"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ChevronRight, Star, Minus, Plus, CheckCircle2, FileText, Download } from "lucide-react";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { AuthModal } from "@/components/auth/AuthModal";
import {
  getProductById,
  getProductVariants,
  getRelatedProducts,
  getProductReviews,
  createProductReview,
  addToCart,
  submitLead,
  getStoredUser,
  getStoredToken,
  resolveMediaUrl,
  type ApiProduct,
  type ApiProductDetail,
  type ApiReview,
  type ApiUser,
} from "@/lib/api";

function ProductDetailContent() {
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const [product, setProduct] = React.useState<ApiProductDetail | null>(null);
  const [variants, setVariants] = React.useState<ApiProductDetail[]>([]);
  const [selectedVariant, setSelectedVariant] = React.useState<ApiProductDetail | null>(null);
  const [related, setRelated] = React.useState<ApiProduct[]>([]);
  const [reviews, setReviews] = React.useState<ApiReview[]>([]);
  const [loading, setLoading] = React.useState(true);

  const [qty, setQty] = React.useState(1);
  const [selectedUnit, setSelectedUnit] = React.useState<string>("");
  const [cartMsg, setCartMsg] = React.useState("");
  const [addingCart, setAddingCart] = React.useState(false);
  const [showQueryForm, setShowQueryForm] = React.useState(false);
  const [queryName, setQueryName] = React.useState("");
  const [queryEmail, setQueryEmail] = React.useState("");
  const [queryPhone, setQueryPhone] = React.useState("");
  const [queryCity, setQueryCity] = React.useState("");
  const [queryMsg, setQueryMsg] = React.useState("");
  const [queryStatus, setQueryStatus] = React.useState("");
  const [sendingQuery, setSendingQuery] = React.useState(false);
  const [zoomPos, setZoomPos] = React.useState({ x: 50, y: 50 });
  const [zooming, setZooming] = React.useState(false);
  const [user, setUser] = React.useState<ApiUser | null>(null);
  const [authOpen, setAuthOpen] = React.useState(false);

  const [rating, setRating] = React.useState(5);
  const [comment, setComment] = React.useState("");
  const [reviewMsg, setReviewMsg] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);

  React.useEffect(() => {
    const u = getStoredUser();
    setUser(u);
    if (u) {
      setQueryName(u.name || "");
      setQueryEmail(u.email || "");
    }
  }, []);

  React.useEffect(() => {
    if (!id) return;
    let active = true;
    setLoading(true);

    Promise.all([
      getProductById(id).catch(() => null),
      getProductVariants(id).catch(() => []),
      getRelatedProducts(id, 4).catch(() => []),
      getProductReviews(id).catch(() => []),
    ])
      .then(([prod, vars, rel, revs]) => {
        if (!active) return;
        setProduct(prod);
        setVariants(vars);
        setSelectedVariant(vars[0] || prod);
        setRelated(rel);
        setReviews(revs);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  const activeItem = selectedVariant || product;
  const unitOptions = React.useMemo(() => {
    const list = activeItem?.availableUnits?.length
      ? activeItem.availableUnits
      : activeItem?.unit
        ? [activeItem.unit]
        : [];
    return list;
  }, [activeItem]);

  React.useEffect(() => {
    if (unitOptions.length > 0 && !unitOptions.includes(selectedUnit)) {
      setSelectedUnit(unitOptions[0]);
    }
  }, [unitOptions, selectedUnit]);

  const unitPrice = React.useMemo(() => {
    const match = activeItem?.unitPrices?.find(
      (u) => u.unit.toLowerCase() === selectedUnit.toLowerCase()
    );
    return match ? match.price : activeItem?.price;
  }, [activeItem, selectedUnit]);

  const handleAddToCart = async (buyNow = false) => {
    if (!activeItem) return;
    if (!getStoredToken()) {
      setAuthOpen(true);
      return;
    }
    setAddingCart(true);
    setCartMsg("");
    try {
      await addToCart(activeItem._id, qty, selectedUnit || activeItem.unit);
      if (buyNow) {
        window.dispatchEvent(new CustomEvent("thermox:open-cart"));
      } else {
        setCartMsg("Added to cart.");
      }
    } catch (err) {
      setCartMsg(err instanceof Error ? err.message : "Could not add to cart");
    } finally {
      setAddingCart(false);
    }
  };
  const parentProduct = (
    product as {
      product?: {
        name?: string;
        compatibilityPoints?: string[];
        documents?: { _id?: string; title: string; url: string; type?: string }[];
      };
    } | null
  )?.product;
  const displayName =
    parentProduct?.name ||
    product?.name ||
    activeItem?.name ||
    activeItem?.variantName ||
    "Product Details";
  const compatibilityPoints = parentProduct?.compatibilityPoints || [];
  const documents = parentProduct?.documents || [];
  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
      : "0.0";

  const compatibleAndRelated = React.useMemo(() => {
    const combined = [
      ...(product?.compatibleProducts || []),
      ...(product?.recommendedProducts || []),
      ...(product?.relatedSystems || []),
      ...related,
    ];
    const seen = new Set<string>();
    return combined.filter((item) => {
      const key = item._id;
      if (!key || key === id || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, [product, related, id]);

  const handleQuerySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSendingQuery(true);
    setQueryStatus("");
    try {
      await submitLead({
        name: queryName,
        email: queryEmail,
        phone: queryPhone,
        city: queryCity,
        message: `[Product Query: ${displayName}${activeItem?.variantName ? ` (${activeItem.variantName})` : ""}] ${queryMsg}`,
      });
      setQueryMsg("");
      setQueryStatus("Query submitted! Our team will contact you shortly.");
      setShowQueryForm(false);
    } catch (err) {
      setQueryStatus(err instanceof Error ? err.message : "Could not submit query");
    } finally {
      setSendingQuery(false);
    }
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
    setSubmitting(true);
    setReviewMsg("");
    try {
      await createProductReview(id, rating, comment);
      setComment("");
      setReviewMsg("Review submitted.");
      const updated = await getProductReviews(id);
      setReviews(updated);
    } catch (err) {
      setReviewMsg(err instanceof Error ? err.message : "Could not submit review");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B1221]">
      <Navbar />
      <main className="flex-1 pt-28 pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb + Contact Pill */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <nav className="flex items-center gap-1.5 text-xs sm:text-sm text-[#4D5B6E]">
              <Link href="/" className="hover:text-[#000080]">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <Link href="/products" className="hover:text-[#000080]">
                Products
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="font-semibold text-[#0B1221] truncate max-w-[220px] sm:max-w-xs">
                {displayName}
              </span>
            </nav>

            <Link
              href="/#contact"
              className="inline-flex items-center rounded-full bg-[#0B1221] px-4 py-2 text-xs font-semibold text-white hover:bg-[#000080] transition-colors"
            >
              Need Help? Contact Us
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-6 h-[420px] rounded-2xl bg-[#F4F6F9] animate-pulse" />
              <div className="lg:col-span-6 space-y-4">
                <div className="h-10 w-3/4 rounded-xl bg-[#F4F6F9] animate-pulse" />
                <div className="h-24 w-full rounded-xl bg-[#F4F6F9] animate-pulse" />
              </div>
            </div>
          ) : !activeItem ? (
            <div className="rounded-2xl border border-border p-12 text-center">
              <p className="text-sm text-[#4D5B6E]">Product not found.</p>
              <Link
                href="/products"
                className="mt-4 inline-block text-sm font-semibold text-[#000080] hover:underline"
              >
                Back to All Products
              </Link>
            </div>
          ) : (
            <>
              {/* Top 2-Column Product Hero */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                {/* Left Image Card with Cursor Lens Zoom */}
                <div className="lg:col-span-6 rounded-2xl border border-border/80 bg-[#F9FAFB] p-4 sm:p-6">
                  <div
                    onMouseEnter={() => setZooming(true)}
                    onMouseLeave={() => setZooming(false)}
                    onMouseMove={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const x = ((e.clientX - rect.left) / rect.width) * 100;
                      const y = ((e.clientY - rect.top) / rect.height) * 100;
                      setZoomPos({ x, y });
                    }}
                    className="aspect-square w-full overflow-hidden rounded-xl bg-white p-4 flex items-center justify-center cursor-zoom-in"
                  >
                    <img
                      src={resolveMediaUrl(activeItem.thumbnail || product?.thumbnail)}
                      alt={displayName}
                      style={{
                        transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                      }}
                      className={`max-h-full max-w-full object-contain transition-transform duration-200 ease-out ${
                        zooming ? "scale-[1.75]" : "scale-100"
                      }`}
                    />
                  </div>
                </div>

                {/* Right Info Column */}
                <div className="lg:col-span-6">
                  <h1 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold tracking-[-0.02em] text-[#0B1221]">
                    {displayName}
                  </h1>

                  <p className="mt-2 text-xs sm:text-sm text-[#4D5B6E]">
                    {reviews.length === 0
                      ? "Be the first to review this item"
                      : `${avgRating} ★ (${reviews.length} review${reviews.length > 1 ? "s" : ""})`}
                  </p>

                  {(activeItem.shortDescription || product?.shortDescription) && (
                    <p className="mt-5 text-sm leading-relaxed text-[#4D5B6E]">
                      {activeItem.shortDescription || product?.shortDescription}
                    </p>
                  )}

                  {/* Variants */}
                  {variants.length > 0 && (
                    <div className="mt-6">
                      <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#4D5B6E] mb-2.5">
                        Variants
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {variants.map((v) => {
                          const isSelected = selectedVariant?._id === v._id;
                          return (
                            <button
                              key={v._id}
                              type="button"
                              onClick={() => setSelectedVariant(v)}
                              className={`rounded-full px-4 py-1.5 text-xs font-semibold border transition-colors ${
                                isSelected
                                  ? "border-[#189947] bg-[#189947]/10 text-[#189947]"
                                  : "border-border text-[#0B1221] hover:border-[#000080]"
                              }`}
                            >
                              {v.variantName || v.name}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Stock, Price, SKU & Unit Details */}
                  <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
                    <div className="rounded-xl border border-border/70 bg-[#F9FAFB] p-3">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#4D5B6E]">
                        Price
                      </div>
                      <div className="mt-1 text-base font-bold text-[#0B1221]">
                        {unitPrice && unitPrice > 0
                          ? `₹${unitPrice.toLocaleString()}`
                          : "Price on Request"}
                      </div>
                    </div>

                    <div className="rounded-xl border border-border/70 bg-[#F9FAFB] p-3">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#4D5B6E]">
                        Availability
                      </div>
                      <div
                        className={`mt-1 text-sm font-bold ${
                          (activeItem.stock ?? 0) > 0
                            ? "text-[#189947]"
                            : "text-red-600"
                        }`}
                      >
                        {(activeItem.stock ?? 0) > 0
                          ? `${activeItem.stock} ${activeItem.unit || "units"} left`
                          : "Out of Stock"}
                      </div>
                    </div>

                    {activeItem.sku && (
                      <div className="rounded-xl border border-border/70 bg-[#F9FAFB] p-3 col-span-2 sm:col-span-1">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#4D5B6E]">
                          SKU
                        </div>
                        <div className="mt-1 text-sm font-semibold text-[#0B1221] truncate">
                          {activeItem.sku}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Unit Selector */}
                  {unitOptions.length > 0 && (
                    <div className="mt-5">
                      <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#4D5B6E] mb-2">
                        Select Unit
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {unitOptions.map((u) => (
                          <button
                            key={u}
                            type="button"
                            onClick={() => setSelectedUnit(u)}
                            className={`rounded-full px-4 py-1.5 text-xs font-semibold border transition-colors ${
                              selectedUnit === u
                                ? "border-[#000080] bg-[#000080] text-white"
                                : "border-border text-[#0B1221] hover:border-[#000080]"
                            }`}
                          >
                            {u}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Quantity + Buy / Add to Cart */}
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <div className="inline-flex items-center rounded-full border border-border px-2 h-11">
                      <button
                        type="button"
                        onClick={() => setQty((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                        className="p-2 text-[#4D5B6E] hover:text-[#0B1221]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <input
                        type="number"
                        min={1}
                        value={qty}
                        onChange={(e) => {
                          const val = parseInt(e.target.value, 10);
                          if (!Number.isNaN(val) && val >= 1) setQty(val);
                        }}
                        aria-label="Quantity"
                        className="w-14 text-center text-sm font-semibold tabular-nums bg-transparent focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setQty((q) => q + 1)}
                        aria-label="Increase quantity"
                        className="p-2 text-[#4D5B6E] hover:text-[#0B1221]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      disabled={addingCart || (activeItem.stock ?? 0) <= 0}
                      onClick={() => handleAddToCart(false)}
                      className="flex-1 min-w-[140px] inline-flex items-center justify-center rounded-full border border-[#000080] bg-white px-5 h-11 text-sm font-semibold text-[#000080] hover:bg-[#000080] hover:text-white transition-colors disabled:opacity-40"
                    >
                      {addingCart ? "Adding..." : "Add to Cart"}
                    </button>

                    <button
                      type="button"
                      disabled={addingCart || (activeItem.stock ?? 0) <= 0}
                      onClick={() => handleAddToCart(true)}
                      className="flex-1 min-w-[140px] inline-flex items-center justify-center rounded-full bg-[#189947] px-5 h-11 text-sm font-semibold text-white hover:bg-[#000080] transition-colors disabled:opacity-40"
                    >
                      Buy Now
                    </button>
                  </div>

                  {cartMsg && (
                    <p className="mt-2.5 text-xs font-medium text-[#189947]">
                      {cartMsg}
                    </p>
                  )}

                  {/* Raise a Query for this Product */}
                  <div className="mt-5 pt-4 border-t border-border/60">
                    <button
                      type="button"
                      onClick={() => {
                        setShowQueryForm((v) => !v);
                        setQueryStatus("");
                      }}
                      className="text-xs font-semibold text-[#000080] hover:underline"
                    >
                      {showQueryForm
                        ? "Close Query Form"
                        : "Have a question? Raise a Query for this product →"}
                    </button>

                    {queryStatus && (
                      <p className="mt-2 text-xs font-medium text-[#189947]">
                        {queryStatus}
                      </p>
                    )}

                    {showQueryForm && (
                      <form
                        onSubmit={handleQuerySubmit}
                        className="mt-3 space-y-2.5 rounded-2xl border border-border/70 bg-[#F9FAFB] p-4"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <input
                            required
                            placeholder="Your Name"
                            value={queryName}
                            onChange={(e) => setQueryName(e.target.value)}
                            className="rounded-xl border border-border bg-white px-3 py-2 text-xs"
                          />
                          <input
                            required
                            type="email"
                            placeholder="Email"
                            value={queryEmail}
                            onChange={(e) => setQueryEmail(e.target.value)}
                            className="rounded-xl border border-border bg-white px-3 py-2 text-xs"
                          />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <input
                            required
                            placeholder="WhatsApp / Phone"
                            value={queryPhone}
                            onChange={(e) => setQueryPhone(e.target.value)}
                            className="rounded-xl border border-border bg-white px-3 py-2 text-xs"
                          />
                          <input
                            required
                            placeholder="City"
                            value={queryCity}
                            onChange={(e) => setQueryCity(e.target.value)}
                            className="rounded-xl border border-border bg-white px-3 py-2 text-xs"
                          />
                        </div>
                        <textarea
                          required
                          rows={2}
                          placeholder={`Ask about ${displayName} (specs, bulk pricing, lead time)...`}
                          value={queryMsg}
                          onChange={(e) => setQueryMsg(e.target.value)}
                          className="w-full rounded-xl border border-border bg-white px-3 py-2 text-xs"
                        />
                        <button
                          type="submit"
                          disabled={sendingQuery}
                          className="rounded-full bg-[#000080] px-5 py-2 text-xs font-semibold text-white hover:bg-[#189947] transition-colors disabled:opacity-50"
                        >
                          {sendingQuery ? "Sending..." : "Submit Query"}
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              </div>

              {/* PRODUCT DETAILS */}
              {(activeItem.description || product?.description) && (
                <section className="mt-12 rounded-2xl border border-border/80 overflow-hidden">
                  <div className="bg-[#F4F6F9] px-6 py-3.5 border-b border-border/70">
                    <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#0B1221]">
                      Product Details
                    </h2>
                  </div>
                  <div
                    className="p-6 text-sm text-[#4D5B6E] leading-relaxed space-y-3 [&_table]:w-full [&_th]:bg-[#F4F6F9] [&_th]:text-[#0B1221] [&_th]:font-semibold"
                    dangerouslySetInnerHTML={{
                      __html: activeItem.description || product?.description || "",
                    }}
                  />
                </section>
              )}

              {/* COMPATIBILITY POINTS & WHY THERMOX */}
              {compatibilityPoints.length > 0 && (
                <section className="mt-8 rounded-2xl border border-border/80 overflow-hidden">
                  <div className="bg-[#F4F6F9] px-6 py-3.5 border-b border-border/70">
                    <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#0B1221]">
                      Why THERMOX &amp; Key Compatibility
                    </h2>
                  </div>
                  <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {compatibilityPoints.map((point, idx) => {
                      const colonIdx = point.indexOf(":");
                      const label = colonIdx > 0 ? point.slice(0, colonIdx).trim() : "";
                      const body = colonIdx > 0 ? point.slice(colonIdx + 1).trim() : point;
                      return (
                        <div
                          key={idx}
                          className="flex items-start gap-3 rounded-xl border border-border/60 bg-[#F9FAFB] p-4"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#189947] mt-0.5" />
                          <div className="text-xs sm:text-sm text-[#4D5B6E] leading-relaxed">
                            {label && (
                              <span className="font-bold text-[#0B1221] mr-1">
                                {label}:
                              </span>
                            )}
                            <span>{body}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* TECHNICAL DATA SHEETS (PDF) */}
              {documents.length > 0 && (
                <section className="mt-8 rounded-2xl border border-border/80 overflow-hidden">
                  <div className="bg-[#F4F6F9] px-6 py-3.5 border-b border-border/70">
                    <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#0B1221]">
                      Technical Data Sheets
                    </h2>
                  </div>
                  <div className="p-6 flex flex-wrap gap-3">
                    {documents.map((doc, idx) => (
                      <a
                        key={doc._id || idx}
                        href={resolveMediaUrl(doc.url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                        className="inline-flex items-center gap-3 rounded-xl border border-border bg-[#F9FAFB] px-4 py-3 text-xs sm:text-sm font-semibold text-[#0B1221] hover:border-[#000080] hover:text-[#000080] transition-colors"
                      >
                        <FileText className="h-4 w-4 text-[#189947]" />
                        <span>{doc.title || "Technical Data Sheet"}</span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#000080]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#000080]">
                          <Download className="h-3 w-3" />
                          {doc.type || "PDF"}
                        </span>
                      </a>
                    ))}
                  </div>
                </section>
              )}

              {/* RATINGS AND REVIEWS */}
              <section className="mt-8 rounded-2xl border border-border/80 overflow-hidden">
                <div className="bg-[#F4F6F9] px-6 py-3.5 border-b border-border/70">
                  <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#0B1221]">
                    Ratings and Reviews
                  </h2>
                </div>
                <div className="p-6">
                  <div className="mb-6">
                    <div className="text-sm font-bold text-[#0B1221]">Ratings</div>
                    <div className="mt-1.5 flex items-center gap-2">
                      <div className="flex items-center gap-0.5 text-[#CBD5E1]">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <Star
                            key={n}
                            className={`h-4 w-4 ${
                              Number(avgRating) >= n
                                ? "text-[#189947] fill-[#189947]"
                                : "fill-current"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-base font-bold text-[#0B1221]">
                        {avgRating}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#4D5B6E]">
                      Based on {reviews.length} rating{reviews.length === 1 ? "" : "s"}
                    </p>
                  </div>

                  <div className="border-t border-border/60 pt-5">
                    <div className="text-sm font-bold text-[#0B1221] mb-4">
                      Customer Reviews
                    </div>

                    {reviews.length > 0 && (
                      <div className="space-y-3 mb-6">
                        {reviews.map((rev) => (
                          <div
                            key={rev._id}
                            className="rounded-xl bg-[#F4F6F9] p-4 text-sm"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-semibold text-[#0B1221]">
                                {typeof rev.user === "object" ? rev.user?.name : "Customer"}
                              </span>
                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#189947]">
                                <Star className="h-3.5 w-3.5 fill-current" />
                                {rev.rating}/5
                              </span>
                            </div>
                            <p className="mt-1.5 text-xs text-[#4D5B6E]">{rev.comment}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {!user ? (
                      <div className="rounded-2xl border border-border/70 p-8 text-center">
                        <p className="text-sm text-[#4D5B6E]">
                          {reviews.length === 0
                            ? "There aren't any reviews for this product yet."
                            : "Sign in to share your experience with this product."}
                        </p>
                        <button
                          type="button"
                          onClick={() => setAuthOpen(true)}
                          className="mt-4 inline-flex items-center rounded-full border border-[#189947] px-5 py-2 text-xs font-semibold text-[#189947] hover:bg-[#189947] hover:text-white transition-colors"
                        >
                          Login to write a review
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleReviewSubmit} className="space-y-3 max-w-xl">
                        <div className="flex items-center gap-3">
                          <label className="text-xs font-semibold text-[#4D5B6E]">
                            Rating:
                          </label>
                          <select
                            value={rating}
                            onChange={(e) => setRating(Number(e.target.value))}
                            className="rounded-lg border border-border px-2.5 py-1 text-xs text-[#0B1221]"
                          >
                            {[5, 4, 3, 2, 1].map((n) => (
                              <option key={n} value={n}>
                                {n} Star{n > 1 ? "s" : ""}
                              </option>
                            ))}
                          </select>
                        </div>
                        <textarea
                          rows={3}
                          required
                          value={comment}
                          onChange={(e) => setComment(e.target.value)}
                          placeholder="Write your review..."
                          className="w-full rounded-xl border border-border px-4 py-2.5 text-sm text-[#0B1221] focus:border-[#000080] focus:outline-none"
                        />
                        {reviewMsg && (
                          <p className="text-xs font-medium text-[#000080]">
                            {reviewMsg}
                          </p>
                        )}
                        <button
                          type="submit"
                          disabled={submitting}
                          className="rounded-full bg-[#000080] px-5 py-2 text-xs font-semibold text-white hover:bg-[#189947] transition-colors disabled:opacity-50"
                        >
                          {submitting ? "Submitting..." : "Submit Review"}
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              </section>

              {/* Compatible & Related Products */}
              {compatibleAndRelated.length > 0 && (
                <section className="mt-12">
                  <h2 className="font-heading text-2xl font-bold text-[#0B1221] mb-6">
                    Compatible &amp; Related{" "}
                    <span className="text-[#000080]">Products</span>
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {compatibleAndRelated.slice(0, 4).map((item) => (
                      <Link
                        key={item._id}
                        href={`/products/${(item as { productId?: string }).productId || item._id}`}
                        className="group rounded-2xl border border-border/70 bg-white overflow-hidden shadow-sm hover:shadow-md hover:border-[#000080]/35 transition-all flex flex-col"
                      >
                        <div className="h-40 w-full overflow-hidden bg-white p-3 border-b border-border/50 flex items-center justify-center">
                          <img
                            src={resolveMediaUrl(item.thumbnail)}
                            alt={item.name}
                            loading="lazy"
                            className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-500"
                          />
                        </div>
                        <div className="p-4">
                          <h3 className="font-heading text-sm font-bold text-[#0B1221] group-hover:text-[#000080] line-clamp-2">
                            {item.name}
                          </h3>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      </main>
      <Footer />

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        onAuthChange={setUser}
      />
    </div>
  );
}

export default function ProductDetailPage() {
  return (
    <React.Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white text-sm text-[#4D5B6E]">
          Loading product...
        </div>
      }
    >
      <ProductDetailContent />
    </React.Suspense>
  );
}
