"use client";

import * as React from "react";
import { X, LogOut, User } from "lucide-react";
import {
  loginUser,
  registerUser,
  logoutUser,
  getStoredUser,
  type ApiUser,
} from "@/lib/api";

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  onAuthChange?: (user: ApiUser | null) => void;
}

export function AuthModal({ open, onClose, onAuthChange }: AuthModalProps) {
  const [mode, setMode] = React.useState<"login" | "register">("login");
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [user, setUser] = React.useState<ApiUser | null>(null);

  React.useEffect(() => {
    setUser(getStoredUser());
  }, [open]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "login") {
        const res = await loginUser(email, password);
        setUser(res.user);
        onAuthChange?.(res.user);
        onClose();
      } else {
        const res = await registerUser(name, email, password, phone);
        setUser(res.user);
        onAuthChange?.(res.user);
        onClose();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setLoading(true);
    await logoutUser();
    setUser(null);
    onAuthChange?.(null);
    setLoading(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0B1221]/60 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl border border-border/70">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-5 top-5 rounded-full p-1.5 text-[#4D5B6E] hover:bg-[#F4F6F9] hover:text-[#0B1221]"
        >
          <X className="h-4 w-4" />
        </button>

        {user ? (
          <div className="space-y-5 text-center py-2">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E9EEF4] text-[#000080]">
              <User className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-heading text-xl font-bold text-[#0B1221]">
                {user.name}
              </h3>
              <p className="text-sm text-[#4D5B6E]">{user.email}</p>
            </div>
            <a
              href="/profile"
              onClick={onClose}
              className="inline-flex w-full items-center justify-center rounded-full border border-[#000080] px-6 py-2.5 text-sm font-semibold text-[#000080] hover:bg-[#000080] hover:text-white transition-colors"
            >
              My Profile &amp; Orders
            </a>
            <button
              type="button"
              onClick={handleLogout}
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0B1221] px-6 py-3 text-sm font-semibold text-white hover:bg-[#000080] transition-colors disabled:opacity-50"
            >
              <LogOut className="h-4 w-4" />
              {loading ? "Signing out..." : "Sign Out"}
            </button>
          </div>
        ) : (
          <>
            <h3 className="font-heading text-2xl font-bold text-[#0B1221]">
              {mode === "login" ? "Sign In" : "Create Account"}
            </h3>
            <p className="mt-1 text-sm text-[#4D5B6E]">
              {mode === "login"
                ? "Access your MFOLKS Thermox account."
                : "Register to post reviews and track enquiries."}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {mode === "register" && (
                <>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#4D5B6E] mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Rajesh Kulkarni"
                      className="w-full rounded-xl border border-border px-4 py-2.5 text-sm text-[#0B1221] focus:border-[#000080] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#4D5B6E] mb-1.5">
                      Phone (Optional)
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border border-border px-4 py-2.5 text-sm text-[#0B1221] focus:border-[#000080] focus:outline-none"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4D5B6E] mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full rounded-xl border border-border px-4 py-2.5 text-sm text-[#0B1221] focus:border-[#000080] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4D5B6E] mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  required
                  minLength={mode === "register" ? 8 : 6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-border px-4 py-2.5 text-sm text-[#0B1221] focus:border-[#000080] focus:outline-none"
                />
              </div>

              {error && (
                <p className="text-xs font-medium text-red-600">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-full bg-[#000080] px-6 py-3 text-sm font-semibold text-white hover:bg-[#189947] transition-colors disabled:opacity-50"
              >
                {loading
                  ? "Please wait..."
                  : mode === "login"
                    ? "Sign In"
                    : "Create Account"}
              </button>
            </form>

            <div className="mt-5 text-center text-xs text-[#4D5B6E]">
              {mode === "login" ? (
                <>
                  New to THERMOX?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setMode("register");
                      setError("");
                    }}
                    className="font-semibold text-[#000080] hover:underline"
                  >
                    Create an account
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setMode("login");
                      setError("");
                    }}
                    className="font-semibold text-[#000080] hover:underline"
                  >
                    Sign in
                  </button>
                </>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
