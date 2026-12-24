"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, Search, Star, X, ChevronLeft, ChevronRight } from "lucide-react";
import { Footer } from "@/components/sections/Footer";
import { Eyebrow } from "@/components/brand/Eyebrow";
import {
  getThermoxProductsPaginated,
  getCategories,
  getProductReviews,
  createProductReview,
  getStoredToken,
  resolveMediaUrl,
  type ApiProduct,
  type ApiReview,
} from "@/lib/api";

function ProductsContent() {
  const searchParams = useSearchParams();
  const [products, setProducts] = React.useState<ApiProduct[]>([]);
  const [categories, setCategories] = React.useState<{ _id: string; name: string }[]>([]);
  const [loading, setLoading] = React.useState(true);

  const [page, setPage] = React.useState(1);
  const [total, setTotal] = React.useState(0);
  const [totalPages, setTotalPages] = React.useState(1);

  const [search, setSearch] = React.useState("");
  const [category, setCategory] = React.useState("");
  const [sort, setSort] = React.useState("");
  const [inStock, setInStock] = React.useState(false);

  React.useEffect(() => {
    const q = searchParams.get("search") || "";
    const cat = searchParams.get("category") || "";
    setSearch(q);
    setCategory(cat);
    setPage(1);
  }, [searchParams]);

  // Selected product modal
  const [selected, setSelected] = React.useState<ApiProduct | null>(null);
  const [reviews, setReviews] = React.useState<ApiReview[]>([]);
  const [reviewsLoading, setReviewsLoading] = React.useState(false);
  const [rating, setRating] = React.useState(5);
  const [comment, setComment] = React.useState("");
  const [reviewMsg, setReviewMsg] = React.useState("");
  const [submittingReview, setSubmittingReview] = React.useState(false);

  React.useEffect(() => {
    getCategories().then(setCategories).catch(() => {});
  }, []);

  React.useEffect(() => {
    let active = true;
    setLoading(true);
    getThermoxProductsPaginated({
      page,
      limit: 20,
      search,
      category,
      sort,
      inStock,
    })
      .then((res) => {
        if (!active) return;
        setProducts(res.products);
        setTotal(res.total);
        setTotalPages(Math.max(1, res.totalPages));
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [page, search, category, sort, inStock]);

  const openProduct = (product: ApiProduct) => {
    setSelected(product);
    setReviews([]);
    setReviewMsg("");
    setComment("");
    setRating(5);
    setReviewsLoading(true);
    getProductReviews(product._id)
      .then(setReviews)
      .catch(() => {})
      .finally(() => setReviewsLoading(false));
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    if (!getStoredToken()) {
      setReviewMsg("Please sign in from the top navbar to post a review.");
      return;
    }
    setSubmittingReview(true);
    setReviewMsg("");
    try {
      await createProductReview(selected._id, rating, comment);
      setComment("");
      setReviewMsg("Review submitted.");
      const updated = await getProductReviews(selected._id);
      setReviews(updated);
    } catch (err) {
      setReviewMsg(err instanceof Error ? err.message : "Could not submit review");
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F9] text-[#0B1221]">
      <main className="flex-1 pt-28 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/#products"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#4D5B6E] hover:text-[#000080] mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <Eyebrow label="Thermox Catalog" />
              <h1 className="mt-2 font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#0B1221]">
                All <span className="text-[#000080]">Thermox Products</span>
              </h1>
              <p className="mt-2 text-sm text-[#4D5B6E]">
                Showing {products.length} of {total} products
              </p>
            </div>
          </div>

          {/* Filters Bar */}
          <div className="mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 rounded-2xl bg-white p-4 border border-border/70 shadow-sm">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4D5B6E]" />
              <input
                type="search"
                value={search}
                onChange={(e) => {
                  setPage(1);
                  setSearch(e.target.value);
                }}
                placeholder="Search products..."
                className="w-full rounded-xl border border-border bg-[#F4F6F9]/50 pl-10 pr-3 py-2 text-sm text-[#0B1221] focus:border-[#000080] focus:outline-none"
              />
            </div>

            <select
              value={category}
              onChange={(e) => {
                setPage(1);
                setCategory(e.target.value);
              }}
              aria-label="Filter by category"
              className="w-full rounded-xl border border-border bg-[#F4F6F9]/50 px-3 py-2 text-sm text-[#0B1221] focus:border-[#000080] focus:outline-none"
            >
              <option value="">All Categories</option>
              {categories.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name}
                </option>
              ))}
            </select>

            <select
              value={sort}
              onChange={(e) => {
                setPage(1);
                setSort(e.target.value);
              }}
              aria-label="Sort products"
              className="w-full rounded-xl border border-border bg-[#F4F6F9]/50 px-3 py-2 text-sm text-[#0B1221] focus:border-[#000080] focus:outline-none"
            >
              <option value="">Sort: Default</option>
              <option value="name">Name: A to Z</option>
              <option value="-name">Name: Z to A</option>
              <option value="-createdAt">Newest First</option>
            </select>

            <label className="inline-flex items-center gap-2.5 rounded-xl border border-border bg-[#F4F6F9]/50 px-3.5 py-2 text-sm font-medium text-[#0B1221] cursor-pointer">
              <input
                type="checkbox"
                checked={inStock}
                onChange={(e) => {
                  setPage(1);
                  setInStock(e.target.checked);
                }}
                className="h-4 w-4 accent-[#189947]"
              />
              In Stock Only
            </label>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="h-72 rounded-2xl bg-white/70 border border-border/60 animate-pulse"
                />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="rounded-2xl bg-white p-12 text-center border border-border/60 text-sm text-[#4D5B6E]">
              No products matched your filters.
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.map((item) => (
                  <Link
                    key={item._id}
                    href={`/products/${(item as { productId?: string }).productId || item._id}`}
                    className="group rounded-2xl bg-white border border-border/70 overflow-hidden shadow-[0_2px_12px_rgba(11,18,33,0.03)] hover:shadow-[0_14px_32px_rgba(11,18,33,0.08)] hover:border-[#000080]/30 hover:-translate-y-0.5 transition-all duration-300 flex flex-col"
                  >
                    <div className="relative h-52 w-full bg-white p-5 border-b border-border/50 flex items-center justify-center overflow-hidden">
                      <img
                        src={resolveMediaUrl(item.thumbnail)}
                        alt={item.name}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          {/* <span className="inline-block rounded-full bg-[#F4F6F9] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#000080]">
                            THERMOX
                          </span> */}
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#189947]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#189947]" />
                            {(item.stock ?? 0) > 0
                              ? `${item.stock} ${item.unit || "units"} left`
                              : "Available"}
                          </span>
                        </div>
                        <h2 className="font-heading text-base font-bold text-[#0B1221] group-hover:text-[#000080] transition-colors line-clamp-2 leading-snug">
                          {item.name}
                        </h2>
                        {item.shortDescription && (
                          <p className="mt-2 text-xs leading-relaxed text-[#4D5B6E] line-clamp-2">
                            {item.shortDescription}
                          </p>
                        )}
                      </div>
                      <div className="mt-5 pt-3.5 border-t border-border/50 flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#4D5B6E]">
                          {item.price && item.price > 0
                            ? `₹${item.price.toLocaleString()}`
                            : "Price on Enquiry"}
                        </span>
                        <span className="font-semibold text-[#000080] group-hover:translate-x-0.5 transition-transform">
                          View Details →
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-10 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="inline-flex items-center gap-1 rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-[#0B1221] hover:border-[#000080] disabled:opacity-40"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Prev
                  </button>
                  <span className="text-sm font-medium text-[#4D5B6E]">
                    Page {page} of {totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={page >= totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    className="inline-flex items-center gap-1 rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-[#0B1221] hover:border-[#000080] disabled:opacity-40"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </main>
      <Footer />

      {/* Product Detail + Reviews Modal */}
      {selected && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0B1221]/65 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-border/70">
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close product details"
              className="sticky top-0 float-right rounded-full bg-[#F4F6F9] p-2 text-[#4D5B6E] hover:text-[#0B1221]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
              <div className="sm:col-span-5 overflow-hidden rounded-2xl bg-[#E9EEF4] border border-border/60">
                <img
                  src={resolveMediaUrl(selected.thumbnail)}
                  alt={selected.name}
                  className="w-full h-56 object-cover"
                />
              </div>
              <div className="sm:col-span-7">
                <span className="inline-block rounded-full bg-[#189947]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#189947]">
                  THERMOX Family
                </span>
                <h2 className="mt-2 font-heading text-2xl font-bold text-[#0B1221]">
                  {selected.name}
                </h2>
                {selected.shortDescription && (
                  <p className="mt-2 text-sm text-[#4D5B6E] leading-relaxed">
                    {selected.shortDescription}
                  </p>
                )}
                <div className="mt-4">
                  <a
                    href="/contact"
                    onClick={() => setSelected(null)}
                    className="inline-flex items-center rounded-full bg-[#000080] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#189947] transition-colors"
                  >
                    Request Quote
                  </a>
                </div>
              </div>
            </div>

            {selected.description && (
              <div
                className="mt-6 pt-6 border-t border-border/60 text-sm text-[#4D5B6E] space-y-3 [&_table]:w-full [&_th]:bg-[#F4F6F9] [&_th]:text-[#0B1221] [&_th]:font-semibold [&_td]:text-[#4D5B6E]"
                dangerouslySetInnerHTML={{ __html: selected.description }}
              />
            )}

            {/* Reviews Section */}
            <div className="mt-8 pt-6 border-t border-border/60">
              <h3 className="font-heading text-lg font-bold text-[#0B1221]">
                Customer Reviews
              </h3>

              {reviewsLoading ? (
                <p className="mt-3 text-xs text-[#4D5B6E]">Loading reviews...</p>
              ) : reviews.length === 0 ? (
                <p className="mt-3 text-xs text-[#4D5B6E]">
                  No reviews yet. Be the first to review this product.
                </p>
              ) : (
                <div className="mt-4 space-y-3">
                  {reviews.map((rev) => (
                    <div
                      key={rev._id}
                      className="rounded-xl bg-[#F4F6F9] p-3.5 text-sm"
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
                      <p className="mt-1 text-xs text-[#4D5B6E]">{rev.comment}</p>
                    </div>
                  ))}
                </div>
              )}

              <form onSubmit={handleReviewSubmit} className="mt-5 space-y-3">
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
                  rows={2}
                  required
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Write your review..."
                  className="w-full rounded-xl border border-border px-3.5 py-2 text-sm text-[#0B1221] focus:border-[#000080] focus:outline-none"
                />
                {reviewMsg && (
                  <p className="text-xs font-medium text-[#000080]">{reviewMsg}</p>
                )}
                <button
                  type="submit"
                  disabled={submittingReview}
                  className="rounded-full bg-[#0B1221] px-5 py-2 text-xs font-semibold text-white hover:bg-[#000080] transition-colors disabled:opacity-50"
                >
                  {submittingReview ? "Submitting..." : "Submit Review"}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <React.Suspense fallback={null}>
      <ProductsContent />
    </React.Suspense>
  );
}
