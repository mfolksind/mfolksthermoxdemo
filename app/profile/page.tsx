"use client";

import * as React from "react";
import Link from "next/link";
import { Package, MapPin, User, LogOut, LifeBuoy } from "lucide-react";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Eyebrow } from "@/components/brand/Eyebrow";
import {
  getOrders,
  getAddresses,
  createAddress,
  setDefaultAddress,
  deleteAddress,
  getSupportTickets,
  createSupportTicket,
  logoutUser,
  getStoredUser,
  getStoredToken,
  type ApiOrder,
  type ApiAddress,
  type ApiSupportTicket,
  type ApiUser,
} from "@/lib/api";

export default function ProfilePage() {
  const [user, setUser] = React.useState<ApiUser | null>(null);
  const [orders, setOrders] = React.useState<ApiOrder[]>([]);
  const [addresses, setAddresses] = React.useState<ApiAddress[]>([]);
  const [tickets, setTickets] = React.useState<ApiSupportTicket[]>([]);
  const [loading, setLoading] = React.useState(true);

  const [showTicketForm, setShowTicketForm] = React.useState(false);
  const [ticketSubject, setTicketSubject] = React.useState("");
  const [ticketDesc, setTicketDesc] = React.useState("");

  // Add address form
  const [showAddrForm, setShowAddrForm] = React.useState(false);
  const [fullName, setFullName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [addressLine1, setAddressLine1] = React.useState("");
  const [city, setCity] = React.useState("");
  const [stateName, setStateName] = React.useState("");
  const [pincode, setPincode] = React.useState("");

  const loadData = React.useCallback(async () => {
    setUser(getStoredUser());
    if (!getStoredToken()) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const [o, a, t] = await Promise.all([
        getOrders().catch(() => []),
        getAddresses().catch(() => []),
        getSupportTickets().catch(() => []),
      ]);
      setOrders(o);
      setAddresses(a);
      setTickets(t);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    loadData();
  }, [loadData]);

  const handleLogout = async () => {
    await logoutUser();
    setUser(null);
    window.location.href = "/";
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
    loadData();
  };

  const handleCreateTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    await createSupportTicket({
      subject: ticketSubject,
      description: ticketDesc,
    });
    setShowTicketForm(false);
    setTicketSubject("");
    setTicketDesc("");
    loadData();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F9] text-[#0B1221]">
      <Navbar />
      <main className="flex-1 pt-28 pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Eyebrow label="Account" />
          <h1 className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-[#0B1221] mb-8">
            My <span className="text-[#000080]">Profile &amp; Orders</span>
          </h1>

          {!user ? (
            <div className="rounded-2xl bg-white p-10 text-center border border-border/70">
              <User className="mx-auto h-8 w-8 text-[#4D5B6E] mb-3" />
              <p className="text-sm text-[#4D5B6E]">
                Please sign in from the top navbar to view your profile, orders, and addresses.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Account + Addresses */}
              <div className="lg:col-span-4 space-y-6">
                <div className="rounded-2xl bg-white p-6 border border-border/70">
                  <h2 className="font-heading text-base font-bold text-[#0B1221]">
                    Account Details
                  </h2>
                  <p className="mt-2 text-sm font-semibold text-[#000080]">
                    {user.name}
                  </p>
                  <p className="text-xs text-[#4D5B6E] mt-0.5">{user.email}</p>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-2 text-xs font-semibold text-red-700 hover:bg-red-100 transition-colors"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Sign Out
                  </button>
                </div>

                <div className="rounded-2xl bg-white p-6 border border-border/70">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-heading text-base font-bold text-[#0B1221] flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-[#189947]" />
                      Saved Addresses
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
                    <form
                      onSubmit={handleAddAddress}
                      className="space-y-2.5 mb-4 pb-4 border-b border-border/60"
                    >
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

                  {addresses.length === 0 ? (
                    <p className="text-xs text-[#4D5B6E]">No saved addresses yet.</p>
                  ) : (
                    <div className="space-y-3">
                      {addresses.map((addr) => (
                        <div
                          key={addr._id}
                          className="rounded-xl border border-border/70 p-3 text-xs"
                        >
                          <div className="flex items-center justify-between font-semibold text-[#0B1221]">
                            <span>
                              {addr.fullName || addr.name}
                              {addr.isDefault && (
                                <span className="ml-2 text-[10px] font-bold text-[#189947]">
                                  DEFAULT
                                </span>
                              )}
                            </span>
                            <div className="flex items-center gap-2">
                              {!addr.isDefault && (
                                <button
                                  type="button"
                                  onClick={() => setDefaultAddress(addr._id).then(loadData)}
                                  className="text-[11px] text-[#000080] hover:underline"
                                >
                                  Set Default
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => deleteAddress(addr._id).then(loadData)}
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
                  )}
                </div>
              </div>

              {/* Right: Orders & Support */}
              <div className="lg:col-span-8 space-y-6">
                <div className="rounded-2xl bg-white p-6 border border-border/70">
                <h2 className="font-heading text-lg font-bold text-[#0B1221] flex items-center gap-2 mb-5">
                  <Package className="h-4 w-4 text-[#000080]" />
                  Order History
                </h2>

                {loading ? (
                  <div className="h-32 rounded-xl bg-[#F4F6F9] animate-pulse" />
                ) : orders.length === 0 ? (
                  <div className="py-8 text-center">
                    <p className="text-sm text-[#4D5B6E]">You have no orders yet.</p>
                    <Link
                      href="/products"
                      className="mt-3 inline-block text-xs font-semibold text-[#000080] hover:underline"
                    >
                      Browse Thermox Products →
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div
                        key={order._id}
                        className="rounded-xl border border-border/70 p-4 space-y-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-bold text-[#0B1221]">
                            Order #{order.orderNumber || order._id.slice(-6).toUpperCase()}
                          </span>
                          <div className="flex items-center gap-2">
                            {order.totalAmount !== undefined && (
                              <span className="font-semibold text-[#0B1221]">
                                ₹{order.totalAmount.toLocaleString("en-IN")}
                              </span>
                            )}
                            <span className="rounded-full bg-[#189947]/10 px-3 py-0.5 font-semibold text-[#189947]">
                              {order.status || "PLACED"}
                            </span>
                          </div>
                        </div>
                        {order.items && order.items.length > 0 && (
                          <div className="space-y-1.5 border-t border-border/50 pt-2.5">
                            {order.items.map((it, idx) => (
                              <div
                                key={it._id || idx}
                                className="flex items-center justify-between text-xs text-[#4D5B6E]"
                              >
                                <span>
                                  {it.variant?.product?.name || it.variant?.variantName || "Product"}{" "}
                                  × {it.quantity} {it.unit || ""}
                                </span>
                                {it.variant?.product?._id && (
                                  <Link
                                    href={`/products/${it.variant.product._id}`}
                                    className="font-semibold text-[#000080] hover:underline"
                                  >
                                    Write Review
                                  </Link>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
                </div>

                {/* Support Tickets */}
                <div className="rounded-2xl bg-white p-6 border border-border/70">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-heading text-lg font-bold text-[#0B1221] flex items-center gap-2">
                      <LifeBuoy className="h-4 w-4 text-[#189947]" />
                      Support Tickets
                    </h2>
                    <button
                      type="button"
                      onClick={() => setShowTicketForm((v) => !v)}
                      className="text-xs font-semibold text-[#000080] hover:underline"
                    >
                      {showTicketForm ? "Cancel" : "+ New Ticket"}
                    </button>
                  </div>

                  {showTicketForm && (
                    <form
                      onSubmit={handleCreateTicket}
                      className="space-y-3 mb-5 pb-5 border-b border-border/60"
                    >
                      <input
                        required
                        placeholder="Subject (e.g. Order delivery query)"
                        value={ticketSubject}
                        onChange={(e) => setTicketSubject(e.target.value)}
                        className="w-full rounded-xl border border-border px-3.5 py-2 text-xs"
                      />
                      <textarea
                        required
                        rows={3}
                        placeholder="Describe your issue..."
                        value={ticketDesc}
                        onChange={(e) => setTicketDesc(e.target.value)}
                        className="w-full rounded-xl border border-border px-3.5 py-2 text-xs"
                      />
                      <button
                        type="submit"
                        className="rounded-full bg-[#000080] px-5 py-2 text-xs font-semibold text-white"
                      >
                        Submit Ticket
                      </button>
                    </form>
                  )}

                  {tickets.length === 0 ? (
                    <p className="text-xs text-[#4D5B6E]">No support tickets yet.</p>
                  ) : (
                    <div className="space-y-3">
                      {tickets.map((t) => (
                        <div
                          key={t._id}
                          className="rounded-xl border border-border/70 p-3.5 text-xs flex items-center justify-between gap-3"
                        >
                          <div>
                            <div className="font-semibold text-[#0B1221]">
                              {t.subject}
                            </div>
                            {t.description && (
                              <p className="text-[#4D5B6E] mt-0.5 line-clamp-1">
                                {t.description}
                              </p>
                            )}
                          </div>
                          <span className="shrink-0 rounded-full bg-[#F4F6F9] px-2.5 py-0.5 font-semibold text-[#000080]">
                            {t.status || "OPEN"}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
