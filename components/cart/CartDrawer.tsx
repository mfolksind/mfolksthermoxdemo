"use client";

import * as React from "react";
import Link from "next/link";
import { Trash2, Plus, Minus, MapPin, ShoppingBag, PartyPopper } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  getCart,
  updateCartItem,
  removeCartItem,
  clearCart,
  getAddresses,
  createAddress,
  setDefaultAddress,
  deleteAddress,
  createOrder,
  createRazorpayOrder,
  verifyRazorpayPayment,
  getStoredToken,
  getStoredUser,
  resolveMediaUrl,
  type ApiCartItem,
  type ApiAddress,
} from "@/lib/api";

interface CartDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CartDrawer({ open, onOpenChange }: CartDrawerProps) {
  const [items, setItems] = React.useState<ApiCartItem[]>([]);
  const [addresses, setAddresses] = React.useState<ApiAddress[]>([]);
  const [selectedAddress, setSelectedAddress] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [loggedIn, setLoggedIn] = React.useState(false);
  const [statusMsg, setStatusMsg] = React.useState("");
  const [orderSuccess, setOrderSuccess] = React.useState(false);

  const [showAddrForm, setShowAddrForm] = React.useState(false);
  const [fullName, setFullName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [addressLine1, setAddressLine1] = React.useState("");
  const [city, setCity] = React.useState("");
  const [stateName, setStateName] = React.useState("");
  const [pincode, setPincode] = React.useState("");

  const loadAll = React.useCallback(async () => {
    if (!getStoredToken()) {
      setLoggedIn(false);
      return;
    }
    setLoggedIn(true);
    setLoading(true);
    try {
      const [c, a] = await Promise.all([
        getCart().catch(() => []),
        getAddresses().catch(() => []),
      ]);
      setItems(c);
      setAddresses(a);
      const def = a.find((x) => x.isDefault) || a[0];
      if (def) setSelectedAddress(def._id);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    if (open) {
      setStatusMsg("");
      setOrderSuccess(false);
      loadAll();
    }
  }, [open, loadAll]);

  const handleQty = async (id: string, nextQty: number) => {
    if (nextQty < 1 || Number.isNaN(nextQty)) return;
    setItems((prev) =>
      prev.map((item) =>
        item._id === id ? { ...item, quantity: nextQty } : item
      )
    );
    updateCartItem(id, nextQty).catch(() => {
      loadAll();
    });
  };

  const handleRemove = async (id: string) => {
    setItems((prev) => prev.filter((item) => item._id !== id));
    removeCartItem(id).catch(() => {
      loadAll();
    });
  };

  const handleAddAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    await createAddress({
      fullName,
      phone,
      addressLine1,
      city,
      state: stateName,
      pincode,
    });
    setShowAddrForm(false);
    setFullName("");
    setPhone("");
    setAddressLine1("");
    setCity("");
    setStateName("");
    setPincode("");
    loadAll();
  };

  const subtotal = React.useMemo(
    () =>
      items.reduce(
        (sum, it) => sum + (it.price ?? it.variant?.price ?? 0) * it.quantity,
        0
      ),
    [items]
  );
  const gstAmount = Math.round(subtotal * 0.18 * 100) / 100;
  const totalPayable = Math.round((subtotal + gstAmount) * 100) / 100;

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      setStatusMsg("Please select or add a delivery address.");
      return;
    }
    if (totalPayable < 1) {
      setStatusMsg(
        "Online payment requires a minimum order value , please contact our sales team."
      );
      return;
    }
    setStatusMsg("");
    try {
      const orderRes = await createOrder(selectedAddress, items, "RAZORPAY");
      const orderId =
        orderRes.order?._id ||
        orderRes.data?._id ||
        orderRes.data?.order?._id ||
        "";

      if (!orderId) {
        throw new Error("Order created, but order ID was missing.");
      }

      const rzpRes = await createRazorpayOrder(orderId, totalPayable);
      const rzpData = rzpRes.data || rzpRes;

      const rzpKey =
        rzpData.key ||
        rzpData.keyId ||
        process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ||
        "rzp_test_1DP5mmOlF5G5ag";
      const rzpOrderId = rzpData.orderId || rzpData.id;

      // Load Razorpay script if not already loaded
      if (!(window as unknown as { Razorpay?: unknown }).Razorpay) {
        await new Promise<void>((resolve, reject) => {
          const script = document.createElement("script");
          script.src = "https://checkout.razorpay.com/v1/checkout.js";
          script.onload = () => resolve();
          script.onerror = () => reject(new Error("Failed to load Razorpay SDK"));
          document.body.appendChild(script);
        });
      }

      const user = getStoredUser();
      const RazorpayCtor = (
        window as unknown as {
          Razorpay: new (opts: Record<string, unknown>) => {
            open: () => void;
            on: (event: string, cb: (res: { error?: { description?: string } }) => void) => void;
          };
        }
      ).Razorpay;

      const rzp = new RazorpayCtor({
        key: rzpKey,
        amount: rzpData.amount,
        currency: rzpData.currency || "INR",
        name: "MFOLKS Thermox",
        description: "Thermal Spray Order",
        order_id: rzpOrderId,
        prefill: {
          name: user?.name || "",
          email: user?.email || "",
        },
        modal: {
          ondismiss: () => {
            setStatusMsg("Payment cancelled. Your order was not completed.");
          },
        },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          try {
            await verifyRazorpayPayment({
              orderId,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });
            await clearCart();
            setOrderSuccess(true);
            loadAll();
          } catch (err) {
            setStatusMsg(
              err instanceof Error ? err.message : "Payment verification failed"
            );
          }
        },
      });
      rzp.on("payment.failed", (resp) => {
        setStatusMsg(
          resp?.error?.description || "Payment failed. Please try again."
        );
      });
      rzp.open();
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : "Could not place order");
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-md bg-white flex flex-col p-0"
      >
        <SheetHeader className="px-6 py-4 border-b border-border/70 text-left">
          <SheetTitle className="font-heading text-lg font-bold text-[#0B1221]">
            Shopping Cart
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {orderSuccess ? (
            <div className="py-10 text-center space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#189947]/15 text-[#189947]">
                <PartyPopper className="h-7 w-7" />
              </div>
              <h3 className="font-heading text-xl font-bold text-[#0B1221]">
                Order Placed Successfully!
              </h3>
              <p className="text-xs text-[#4D5B6E] max-w-xs mx-auto leading-relaxed">
                Thank you for ordering with THERMOX. You can track your order in
                your profile and leave a review on your ordered products.
              </p>
              <div className="pt-2 flex flex-col gap-2">
                <Link
                  href="/profile"
                  onClick={() => onOpenChange(false)}
                  className="w-full rounded-full bg-[#000080] py-2.5 text-xs font-semibold text-white hover:bg-[#189947] transition-colors"
                >
                  View My Orders &amp; Profile
                </Link>
                <Link
                  href="/products"
                  onClick={() => onOpenChange(false)}
                  className="w-full rounded-full border border-border py-2.5 text-xs font-semibold text-[#0B1221] hover:border-[#000080] transition-colors"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          ) : loading ? (
            <div className="space-y-3">
              <div className="h-20 rounded-xl bg-[#F4F6F9] animate-pulse" />
              <div className="h-20 rounded-xl bg-[#F4F6F9] animate-pulse" />
            </div>
          ) : !loggedIn ? (
            <div className="py-12 text-center">
              <ShoppingBag className="mx-auto h-8 w-8 text-[#4D5B6E] mb-3" />
              <p className="text-sm text-[#4D5B6E]">
                Please sign in to view your cart and saved addresses.
              </p>
            </div>
          ) : (
            <>
              {/* Cart Items */}
              <div className="space-y-3">
                {items.length === 0 ? (
                  <div className="rounded-xl bg-[#F4F6F9] p-6 text-center">
                    <p className="text-xs text-[#4D5B6E]">Your cart is empty.</p>
                    <Link
                      href="/products"
                      onClick={() => onOpenChange(false)}
                      className="mt-2 inline-block text-xs font-semibold text-[#000080] hover:underline"
                    >
                      Browse Thermox Products →
                    </Link>
                  </div>
                ) : (
                  items.map((item) => (
                    <div
                      key={item._id}
                      className="flex items-center gap-3 rounded-xl border border-border/70 p-3"
                    >
                      <img
                        src={resolveMediaUrl(item.variant?.thumbnail)}
                        alt={item.variant?.product?.name || "Product"}
                        className="h-16 w-16 rounded-lg object-contain bg-[#F9FAFB] p-1 border border-border/50"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-heading text-xs font-bold text-[#0B1221] truncate">
                          {item.variant?.product?.name ||
                            item.variant?.variantName ||
                            "Product"}
                        </h4>
                        <p className="text-[11px] text-[#4D5B6E] mt-0.5">
                          {item.variant?.variantName}{" "}
                          {item.unit ? `· ${item.unit}` : ""}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleQty(item._id, item.quantity - 1)}
                            className="rounded-full border border-border p-1 hover:border-[#000080]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <input
                            type="number"
                            min={1}
                            value={item.quantity}
                            onChange={(e) => {
                              const val = parseInt(e.target.value, 10);
                              if (!Number.isNaN(val) && val >= 1) {
                                handleQty(item._id, val);
                              }
                            }}
                            aria-label="Quantity"
                            className="w-14 rounded-lg border border-border px-1.5 py-0.5 text-center text-xs font-semibold tabular-nums focus:border-[#000080] focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => handleQty(item._id, item.quantity + 1)}
                            className="rounded-full border border-border p-1 hover:border-[#000080]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemove(item._id)}
                        aria-label="Remove item"
                        className="p-1.5 text-[#4D5B6E] hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))
                )}

                {items.length > 0 && (
                  <Link
                    href="/products"
                    onClick={() => onOpenChange(false)}
                    className="block w-full rounded-xl border border-dashed border-[#000080]/40 py-2.5 text-center text-xs font-semibold text-[#000080] hover:bg-[#000080]/5 transition-colors"
                  >
                    + Add Other Products
                  </Link>
                )}
              </div>

              {/* Delivery Addresses */}
              <div className="border-t border-border/60 pt-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-sm font-bold text-[#0B1221] flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-[#189947]" />
                    Delivery Address
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowAddrForm((v) => !v)}
                    className="text-xs font-semibold text-[#000080] hover:underline"
                  >
                    {showAddrForm ? "Cancel" : "+ Add New"}
                  </button>
                </div>

                {showAddrForm && (
                  <form onSubmit={handleAddAddress} className="space-y-2.5">
                    <input
                      required
                      placeholder="Full Name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full rounded-xl border border-border px-3 py-2 text-xs"
                    />
                    <input
                      required
                      placeholder="Phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-border px-3 py-2 text-xs"
                    />
                    <input
                      required
                      placeholder="Street / Address"
                      value={addressLine1}
                      onChange={(e) => setAddressLine1(e.target.value)}
                      className="w-full rounded-xl border border-border px-3 py-2 text-xs"
                    />
                    <div className="grid grid-cols-3 gap-2">
                      <input
                        required
                        placeholder="City"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="rounded-xl border border-border px-2.5 py-2 text-xs"
                      />
                      <input
                        required
                        placeholder="State"
                        value={stateName}
                        onChange={(e) => setStateName(e.target.value)}
                        className="rounded-xl border border-border px-2.5 py-2 text-xs"
                      />
                      <input
                        required
                        placeholder="Pincode"
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value)}
                        className="rounded-xl border border-border px-2.5 py-2 text-xs"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full rounded-full bg-[#000080] py-2 text-xs font-semibold text-white"
                    >
                      Save Address
                    </button>
                  </form>
                )}

                <div className="space-y-2">
                  {addresses.map((addr) => (
                    <div
                      key={addr._id}
                      onClick={() => setSelectedAddress(addr._id)}
                      className={`rounded-xl border p-3 text-xs cursor-pointer transition-colors ${
                        selectedAddress === addr._id
                          ? "border-[#189947] bg-[#189947]/5"
                          : "border-border/70"
                      }`}
                    >
                      <div className="flex items-center justify-between font-semibold text-[#0B1221]">
                        <span>{addr.fullName || addr.name}</span>
                        <div className="flex items-center gap-2">
                          {!addr.isDefault && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setDefaultAddress(addr._id).then(loadAll);
                              }}
                              className="text-[11px] text-[#000080] hover:underline"
                            >
                              Set Default
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteAddress(addr._id).then(loadAll);
                            }}
                            className="text-[11px] text-red-600 hover:underline"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                      <p className="text-[#4D5B6E] mt-1">
                        {addr.addressLine1 || addr.street}, {addr.city},{" "}
                        {addr.state} {addr.pincode || addr.postalCode}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {loggedIn && !orderSuccess && (
          <div className="border-t border-border/70 px-6 py-4 space-y-3 bg-white">
            {items.length > 0 && (
              <div className="space-y-1.5 text-xs border-b border-border/60 pb-3">
                <div className="flex justify-between text-[#4D5B6E]">
                  <span>Subtotal</span>
                  <span className="font-medium text-[#0B1221]">
                    ₹{subtotal.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="flex justify-between text-[#4D5B6E]">
                  <span>GST (18%)</span>
                  <span className="font-medium text-[#0B1221]">
                    ₹{gstAmount.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold text-[#0B1221] pt-1">
                  <span>Total Payable</span>
                  <span className="text-[#000080]">
                    ₹{totalPayable.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              </div>
            )}
            {statusMsg && (
              <p className="text-xs font-semibold text-red-600">{statusMsg}</p>
            )}
            <button
              type="button"
              disabled={items.length === 0}
              onClick={handlePlaceOrder}
              className="w-full rounded-full bg-[#189947] py-3 text-sm font-semibold text-white hover:bg-[#000080] transition-colors disabled:opacity-40"
            >
              Place Order
            </button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
