const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "https://api.mfolks.com/api";

const TOKEN_KEY = "thermox_access_token";
const REFRESH_KEY = "thermox_refresh_token";
const USER_KEY = "thermox_user";

export interface ApiUser {
  _id: string;
  name: string;
  email: string;
  role?: string;
  family?: string;
}

export interface ApiFamily {
  _id: string;
  name: string;
  slug: string;
}

export interface ApiProduct {
  _id: string;
  name: string;
  slug?: string;
  description?: string;
  shortDescription?: string;
  price?: number;
  stock?: number;
  unit?: string;
  images?: string[];
  thumbnail?: string;
  category?: { _id: string; name: string } | string;
  family?: { _id: string; name: string; slug?: string } | string;
  status?: string;
}

export interface ApiReview {
  _id: string;
  rating: number;
  comment: string;
  user?: { _id: string; name: string } | string;
  createdAt?: string;
}

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function getStoredRefreshToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(REFRESH_KEY);
}

export function getStoredUser(): ApiUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as ApiUser) : null;
  } catch {
    return null;
  }
}

export function setAuthSession(
  accessToken: string,
  refreshToken: string | undefined,
  user: ApiUser
) {
  if (typeof window === "undefined") return;
  localStorage.setItem(TOKEN_KEY, accessToken);
  if (refreshToken) localStorage.setItem(REFRESH_KEY, refreshToken);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearAuthSession() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(REFRESH_KEY);
  localStorage.removeItem(USER_KEY);
}

export function resolveMediaUrl(path?: string): string {
  if (!path) return "/media/shaft-coating.jpg";
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  const host = API_BASE.replace(/\/api\/?$/, "");
  if (path.startsWith("/uploads")) {
    return `${host}${path}`;
  }
  if (path.startsWith("/")) {
    return path;
  }
  return `${host}/uploads/${path.replace(/^uploads\//, "")}`;
}

async function refreshAccessToken(): Promise<string | null> {
  const refreshToken = getStoredRefreshToken();
  if (!refreshToken) return null;

  const res = await fetch(`${API_BASE}/auth/refresh`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken }),
  });
  if (!res.ok) {
    clearAuthSession();
    return null;
  }

  const body = await res.json().catch(() => ({}));
  const newAccess =
    body?.tokens?.accessToken ||
    body?.data?.tokens?.accessToken ||
    body?.accessToken;
  const newRefresh =
    body?.tokens?.refreshToken ||
    body?.data?.tokens?.refreshToken ||
    body?.refreshToken;

  if (newAccess && typeof window !== "undefined") {
    localStorage.setItem(TOKEN_KEY, newAccess);
    if (newRefresh) localStorage.setItem(REFRESH_KEY, newRefresh);
    return newAccess;
  }

  clearAuthSession();
  return null;
}

async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {},
  retry = true
): Promise<T> {
  const token = getStoredToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  if (res.status === 401 && retry && !endpoint.startsWith("/auth/")) {
    const newToken = await refreshAccessToken();
    if (newToken) {
      return apiFetch<T>(endpoint, options, false);
    }
  }

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || `Request failed (${res.status})`);
  }

  return res.json() as Promise<T>;
}

// --- Auth ---
type AuthResponse = {
  user?: ApiUser;
  tokens?: { accessToken?: string; refreshToken?: string };
  accessToken?: string;
  refreshToken?: string;
  data?: {
    user?: ApiUser;
    tokens?: { accessToken?: string; refreshToken?: string };
  };
};

function persistAuthResponse(res: AuthResponse): ApiUser | null {
  const user = res.user || res.data?.user;
  const accessToken =
    res.tokens?.accessToken || res.data?.tokens?.accessToken || res.accessToken;
  const refreshToken =
    res.tokens?.refreshToken ||
    res.data?.tokens?.refreshToken ||
    res.refreshToken;

  if (accessToken && user) {
    setAuthSession(accessToken, refreshToken, user);
    return user;
  }
  return user || null;
}

export async function loginUser(email: string, password: string) {
  const data = await apiFetch<AuthResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  const user = persistAuthResponse(data);
  return { user };
}

export async function registerUser(
  name: string,
  email: string,
  password: string,
  phone?: string
) {
  const data = await apiFetch<AuthResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify({
      name,
      email,
      password,
      ...(phone?.trim() ? { phone: phone.trim() } : {}),
      source: "website",
    }),
  });
  const user = persistAuthResponse(data);
  return { user };
}

export async function logoutUser() {
  const refreshToken = getStoredRefreshToken();
  try {
    await apiFetch("/auth/logout", {
      method: "POST",
      body: JSON.stringify(refreshToken ? { refreshToken } : {}),
    });
  } catch {
    // Always clear local session even if backend logout fails
  } finally {
    clearAuthSession();
  }
}

export interface PaginatedProducts {
  products: ApiProduct[];
  total: number;
  page: number;
  totalPages: number;
}

export async function getThermoxProductsPaginated(params: {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  sort?: string;
  inStock?: boolean;
}): Promise<PaginatedProducts> {
  const qs = new URLSearchParams({
    familySlug: "thermox",
    status: "ACTIVE",
    limit: String(params.limit ?? 20),
    page: String(params.page ?? 1),
  });
  if (params.search?.trim()) qs.set("search", params.search.trim());
  if (params.category) qs.set("category", params.category);
  if (params.sort) qs.set("sort", params.sort);
  if (params.inStock) qs.set("inStock", "true");

  const res = await apiFetch<{
    data?: {
      data?: ApiProduct[];
      total?: number;
      page?: number;
      totalPages?: number;
    };
  }>(`/products?${qs.toString()}`);

  const payload = res.data || {};
  return {
    products: Array.isArray(payload.data) ? payload.data : [],
    total: payload.total ?? 0,
    page: payload.page ?? (params.page ?? 1),
    totalPages: payload.totalPages ?? 1,
  };
}

export interface ApiProductDetail extends ApiProduct {
  productId?: string;
  variantName?: string;
  sku?: string;
  unit?: string;
  availableUnits?: string[];
  unitPrices?: { unit: string; price: number }[];
  stock?: number;
  relatedSystems?: ApiProduct[];
  compatibleProducts?: ApiProduct[];
  recommendedProducts?: ApiProduct[];
}

export async function getProductById(id: string): Promise<ApiProductDetail | null> {
  const res = await apiFetch<{ data?: ApiProductDetail; product?: ApiProductDetail }>(
    `/products/${id}`
  );
  return res.data || res.product || null;
}

export async function getProductVariants(productId: string): Promise<ApiProductDetail[]> {
  const res = await apiFetch<{
    data?: ApiProductDetail[] | { data?: ApiProductDetail[] };
    variants?: ApiProductDetail[];
  }>(`/products/${productId}/variants`);
  if (Array.isArray(res.variants)) return res.variants;
  if (Array.isArray(res.data)) return res.data;
  if (res.data && Array.isArray(res.data.data)) return res.data.data;
  return [];
}

export async function getRelatedProducts(id: string, limit = 4): Promise<ApiProduct[]> {
  const res = await apiFetch<{
    data?: ApiProduct[] | { data?: ApiProduct[] };
    products?: ApiProduct[];
  }>(`/products/${id}/related?limit=${limit}`);
  if (Array.isArray(res.products)) return res.products;
  if (Array.isArray(res.data)) return res.data;
  if (res.data && Array.isArray(res.data.data)) return res.data.data;
  return [];
}

export async function getCategories(): Promise<{ _id: string; name: string }[]> {
  const res = await apiFetch<{
    data?: { _id: string; name: string }[] | { data?: { _id: string; name: string }[] };
  }>("/categories?limit=50");
  if (Array.isArray(res.data)) return res.data;
  if (res.data && Array.isArray(res.data.data)) return res.data.data;
  return [];
}
export async function getThermoxProducts(limit = 12, page = 1): Promise<ApiProduct[]> {
  const res = await apiFetch<{
    products?: ApiProduct[];
    data?: ApiProduct[] | { data?: ApiProduct[]; total?: number };
  }>(`/products?familySlug=thermox&status=ACTIVE&limit=${limit}&page=${page}`);

  if (Array.isArray(res.products)) return res.products;
  if (Array.isArray(res.data)) return res.data;
  if (res.data && Array.isArray(res.data.data)) return res.data.data;
  return [];
}

// --- Cart ---
export interface ApiCartItem {
  _id: string;
  quantity: number;
  unit?: string;
  price?: number;
  variant?: {
    _id: string;
    variantName?: string;
    thumbnail?: string;
    price?: number;
    product?: { _id: string; name?: string };
  };
}

export async function getCart(): Promise<ApiCartItem[]> {
  const res = await apiFetch<{
    data?: { items?: ApiCartItem[] } | ApiCartItem[];
    items?: ApiCartItem[];
  }>("/carts");
  if (Array.isArray(res.items)) return res.items;
  if (Array.isArray(res.data)) return res.data;
  if (res.data && Array.isArray(res.data.items)) return res.data.items;
  return [];
}

export async function updateCartItem(itemId: string, quantity: number) {
  return apiFetch(`/carts/items/${itemId}`, {
    method: "PATCH",
    body: JSON.stringify({ quantity }),
  });
}

export async function removeCartItem(itemId: string) {
  return apiFetch(`/carts/items/${itemId}`, { method: "DELETE" });
}

export async function clearCart() {
  return apiFetch("/carts", { method: "DELETE" });
}

// --- Addresses ---
export interface ApiAddress {
  _id: string;
  fullName?: string;
  name?: string;
  phone?: string;
  street?: string;
  addressLine1?: string;
  city: string;
  state: string;
  postalCode?: string;
  pincode?: string;
  country?: string;
  isDefault?: boolean;
}

export async function getAddresses(): Promise<ApiAddress[]> {
  const res = await apiFetch<{
    data?: ApiAddress[] | { data?: ApiAddress[] };
    addresses?: ApiAddress[];
  }>("/addresses");
  if (Array.isArray(res.addresses)) return res.addresses;
  if (Array.isArray(res.data)) return res.data;
  if (res.data && Array.isArray(res.data.data)) return res.data.data;
  return [];
}

export async function createAddress(payload: {
  fullName: string;
  phone: string;
  addressLine1: string;
  city: string;
  state: string;
  pincode: string;
  country?: string;
}) {
  return apiFetch("/addresses", {
    method: "POST",
    body: JSON.stringify({
      ...payload,
      street: payload.addressLine1,
      postalCode: payload.pincode,
      country: payload.country || "India",
    }),
  });
}

export async function setDefaultAddress(id: string) {
  return apiFetch(`/addresses/${id}/default`, { method: "PATCH" });
}

export async function deleteAddress(id: string) {
  return apiFetch(`/addresses/${id}`, { method: "DELETE" });
}

// --- Orders ---
export interface ApiOrder {
  _id: string;
  orderNumber?: string;
  status?: string;
  totalAmount?: number;
  createdAt?: string;
  items?: {
    _id?: string;
    quantity: number;
    unit?: string;
    price?: number;
    variant?: {
      _id?: string;
      variantName?: string;
      product?: { _id?: string; name?: string };
    };
  }[];
}

export async function createOrder(
  addressId: string,
  items?: ApiCartItem[],
  paymentMethod: "RAZORPAY" | "COD" = "RAZORPAY"
) {
  return apiFetch<{
    message?: string;
    order?: { _id: string };
    data?: { _id?: string; order?: { _id: string } };
  }>("/orders", {
    method: "POST",
    body: JSON.stringify({
      addressId,
      shippingAddressId: addressId,
      paymentMethod,
      ...(items?.length
        ? {
            items: items.map((i) => ({
              variantId: i.variant?._id,
              quantity: i.quantity,
              unit: i.unit,
            })),
          }
        : {}),
    }),
  });
}

// --- Payments (Razorpay) ---
export async function createRazorpayOrder(orderId: string, amount?: number) {
  return apiFetch<{
    key?: string;
    keyId?: string;
    orderId?: string;
    id?: string;
    amount?: number;
    currency?: string;
    data?: {
      key?: string;
      keyId?: string;
      orderId?: string;
      id?: string;
      amount?: number;
      currency?: string;
    };
  }>("/payments/razorpay/create-order", {
    method: "POST",
    body: JSON.stringify({
      orderId,
      ...(amount && amount >= 1 ? { amount } : {}),
    }),
  });
}

export async function verifyRazorpayPayment(payload: {
  orderId: string;
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}) {
  return apiFetch<{ message?: string }>("/payments/razorpay/verify", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function getOrders(): Promise<ApiOrder[]> {
  const res = await apiFetch<{
    data?: ApiOrder[] | { data?: ApiOrder[] };
    orders?: ApiOrder[];
  }>("/orders");
  if (Array.isArray(res.orders)) return res.orders;
  if (Array.isArray(res.data)) return res.data;
  if (res.data && Array.isArray(res.data.data)) return res.data.data;
  return [];
}

// --- Cart ---
export async function addToCart(
  variantId: string,
  quantity: number,
  unit?: string
) {
  return apiFetch<{ message?: string; data?: unknown }>("/carts/items", {
    method: "POST",
    body: JSON.stringify({
      variantId,
      productId: variantId,
      quantity,
      ...(unit ? { unit } : {}),
    }),
  });
}

// --- Reviews ---
export async function getProductReviews(productId: string): Promise<ApiReview[]> {
  const res = await apiFetch<{ reviews?: ApiReview[]; data?: ApiReview[] }>(
    `/reviews/product/${productId}`
  );
  return res.reviews || res.data || [];
}

export async function createProductReview(
  productId: string,
  rating: number,
  comment: string
) {
  return apiFetch<{ review?: ApiReview; message?: string }>("/reviews", {
    method: "POST",
    body: JSON.stringify({ product: productId, productId, rating, comment }),
  });
}

// --- Support Tickets ---
export interface ApiSupportTicket {
  _id: string;
  subject: string;
  description?: string;
  status?: string;
  priority?: string;
  createdAt?: string;
}

export interface ApiTicketMessage {
  _id: string;
  message: string;
  sender?: { _id?: string; name?: string; role?: string } | string;
  createdAt?: string;
}

export async function getSupportTickets(): Promise<ApiSupportTicket[]> {
  const res = await apiFetch<{
    data?: ApiSupportTicket[] | { data?: ApiSupportTicket[] };
    tickets?: ApiSupportTicket[];
  }>("/support/tickets");
  if (Array.isArray(res.tickets)) return res.tickets;
  if (Array.isArray(res.data)) return res.data;
  if (res.data && Array.isArray(res.data.data)) return res.data.data;
  return [];
}

export async function createSupportTicket(payload: {
  subject: string;
  description: string;
  priority?: string;
}) {
  return apiFetch("/support/tickets", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function getTicketMessages(
  ticketId: string
): Promise<ApiTicketMessage[]> {
  const res = await apiFetch<{
    data?: ApiTicketMessage[] | { messages?: ApiTicketMessage[] };
    messages?: ApiTicketMessage[];
  }>(`/support/tickets/${ticketId}/messages`);
  if (Array.isArray(res.messages)) return res.messages;
  if (Array.isArray(res.data)) return res.data;
  if (res.data && Array.isArray(res.data.messages)) return res.data.messages;
  return [];
}

export async function replyToTicket(ticketId: string, message: string) {
  return apiFetch(`/support/tickets/${ticketId}/messages`, {
    method: "POST",
    body: JSON.stringify({ message }),
  });
}

// --- Leads ---
export async function submitLead(payload: {
  name: string;
  email: string;
  phone?: string;
  city?: string;
  company?: string;
  subject?: string;
  message: string;
}) {
  return apiFetch<{ message?: string }>("/leads", {
    method: "POST",
    body: JSON.stringify({
      fullName: payload.name,
      email: payload.email,
      whatsappNumber: payload.phone?.trim() || "0000000000",
      city: payload.city?.trim() || "India",
      company: payload.company,
      subject: payload.subject || "Product Query",
      message: payload.message,
      source: "website",
    }),
  });
}
