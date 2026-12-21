"use client";

import * as React from "react";
import Link from "next/link";
import { Trash2, Plus, Minus, MapPin, ShoppingBag } from "lucide-react";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Eyebrow } from "@/components/brand/Eyebrow";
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
  getStoredToken,
  resolveMediaUrl,
  type ApiCartItem,
  type ApiAddress,
} from "@/lib/api";

export default function CartPage() {
  const [items, setItems] = React.useState<ApiCartItem[]>([]);
  const [addresses, setAddresses] = React.useState<ApiAddress[]>([]);
  const [selectedAddress, setSelectedAddress] = React.useState("");
  const [loading, setLoading] = React.useState(true);
  const [loggedIn, setLoggedIn] = React.useState(false);
  const [statusMsg, setStatusMsg] = React.useState("");

  // New address form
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
      setLoading(false);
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
    loadAll();
  }, [loadAll]);

  const handleQty = async (id: string, nextQty: number) => {
    if (nextQty < 1) return;
    await updateCartItem(id, nextQty);
    loadAll();
  };

  const handleRemove = async (id: string) => {
    await removeCartItem(id);
    loadAll();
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

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      setStatusMsg("Please select or add a delivery address.");
      return;
    }
    setStatusMsg("");
    try {
      await createOrder(selectedAddress);
      await clearCart();
      setStatusMsg("Order placed successfully!");
      loadAll();
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : "Could not place order");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F9] text-[#0B1221]">
      <Navbar />
      <main className="flex-1 pt-28 pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Eyebrow label="Your Cart & Addresses" />
          <h1 className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-[#0B1221] mb-8">
            Shopping <span className="text-[#000080]">Cart</span>
          </h1>

          {loading ? (
            <div className="h-48 rounded-2xl bg-white animate-pulse" />
          ) : !loggedIn ? (
            <div className="rounded-2xl bg-white p-10 text-center border border-border/70">
              <ShoppingBag className="mx-auto h-8 w-8 text-[#4D5B6E] mb-3" />
              <p className="text-sm text-[#4D5B6E]">
                Please sign in from the top navbar to view your cart and saved addresses.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Cart Items */}
              <div className="lg:col-span-7 space-y-4">
                {items.length === 0 ? (
                  <div className="rounded-2xl bg-white p-10 text-center border border-border/70">
                    <p className="text-sm text-[#4D5B6E]">Your cart is empty.</p>
                    <Link
                      href="/products"
                      className="mt-4 inline-block text-sm font-semibold text-[#000080] hover:underline"
                    >
                      Browse Thermox Products →
                    </Link>
                  </div>
                ) : (
                  items.map((item) => (
                    <div
                      key={item._id}
                      className="flex items-center gap-4 rounded-2xl bg-white p-4 border border-border/70"
                    >
                      <img
                        src={resolveMediaUrl(item.variant?.thumbnail)}
                        alt={item.variant?.product?.name || "Product"}
                        className="h-20 w-20 rounded-xl object-contain bg-[#F9FAFB] p-1 border border-border/50"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-heading text-sm font-bold text-[#0B1221] truncate">
                          {item.variant?.product?.name || item.variant?.variantName || "Product"}
                        </h3>
                        <p className="text-xs text-[#4D5B6E] mt-0.5">
                          {item.variant?.variantName} {item.unit ? `· ${item.unit}` : ""}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleQty(item._id, item.quantity - 1)}
                            className="rounded-full border border-border p-1 hover:border-[#000080]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="text-xs font-semibold w-6 text-center">
                            {item.quantity}
                          </span>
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
                        className="p-2 text-[#4D5B6E] hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Saved Addresses & Order */}
              <div className="lg:col-span-5 rounded-2xl bg-white p-6 border border-border/70 space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-heading text-lg font-bold text-[#0B1221] flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#189947]" />
                    Delivery Address
                  </h2>
                  <button
                    type="button"
                    onClick={() => setShowAddrForm((v) => !v)}
                    className="text-xs font-semibold text-[#000080] hover:underline"
                  >
                    {showAddrForm ? "Cancel" : "+ Add New"}
                  </button>
                </div>

                {showAddrForm && (
                  <form onSubmit={handleAddAddress} className="space-y-3 border-t border-border/60 pt-4">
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
                        className="rounded-xl border border-border px-3 py-2 text-xs"
                      />
                      <input
                        required
                        placeholder="State"
                        value={stateName}
                        onChange={(e) => setStateName(e.target.value)}
                        className="rounded-xl border border-border px-3 py-2 text-xs"
                      />
                      <input
                        required
                        placeholder="Pincode"
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value)}
                        className="rounded-xl border border-border px-3 py-2 text-xs"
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

                <div className="space-y-2.5">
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
                        {addr.addressLine1 || addr.street}, {addr.city}, {addr.state}{" "}
                        {addr.pincode || addr.postalCode}
                      </p>
                    </div>
                  ))}
                </div>

                {statusMsg && (
                  <p className="text-xs font-semibold text-[#189947]">{statusMsg}</p>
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
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
