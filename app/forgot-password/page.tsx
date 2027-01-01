"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ShieldAlert, User } from "lucide-react";

export default function ForgotPasswordPage() {
  const [identifier, setIdentifier] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to send reset link");
      }

      setSuccessMessage(data.message || "Password reset email sent!");
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-emerald-deep p-4 text-ink">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-gold/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -bottom-32 h-96 w-96 rounded-full bg-emerald/40 blur-[120px]"
      />

      <div className="relative z-10 w-full max-w-md rounded-[32px] border border-border bg-ivory p-8 shadow-[var(--shadow-floating)]">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald shadow-md">
            <Image
              src="/brand/crest-gold.png"
              alt="Karen Hospitality"
              width={44}
              height={38}
              className="h-auto w-10"
            />
          </div>
          <h1 className="m-0 font-display text-2xl font-semibold tracking-wide uppercase text-emerald">
            Reset Password
          </h1>
          <p className="mt-2 text-xs leading-relaxed font-semibold text-text-muted">
            Enter your registered Email ID, Username, or Mobile Number.
          </p>
        </div>

        {error ? (
          <div
            role="alert"
            className="mb-6 flex items-start gap-3 rounded-2xl border border-garnet/30 bg-garnet/10 p-4 text-sm text-garnet"
          >
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" />
            <span>{error}</span>
          </div>
        ) : null}

        {successMessage ? (
          <div className="space-y-6">
            <div className="space-y-3 rounded-2xl border border-emerald/25 bg-mint p-5 text-center text-sm text-emerald">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald" />
              <h2 className="m-0 text-lg font-bold text-emerald">
                Check Your Email
              </h2>
              <p className="m-0 text-xs leading-relaxed text-text-muted">
                {successMessage}
              </p>
            </div>

            <Link
              href="/admin/login"
              className="block w-full rounded-full bg-garnet px-4 py-3.5 text-center text-sm font-semibold text-white no-underline shadow-md transition-[filter] hover:brightness-110"
            >
              Return to Admin Login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="forgot-identifier"
                className="mb-2 block text-xs font-bold tracking-wider uppercase text-emerald"
              >
                Email ID / Username / Mobile No.
              </label>
              <div className="relative">
                <User className="absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-text-subtle" />
                <input
                  id="forgot-identifier"
                  type="text"
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="Enter username, email, or mobile"
                  className="w-full rounded-2xl border border-border-input bg-white py-3 pr-4 pl-12 text-sm font-medium text-emerald placeholder:text-text-subtle focus:border-gold focus:ring-1 focus:ring-gold focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="min-h-[48px] w-full cursor-pointer rounded-full bg-garnet px-4 py-3.5 text-sm font-semibold tracking-wide text-white shadow-md transition-[filter,transform] hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Validating & Sending…" : "Send Password Reset Email"}
            </button>

            <div className="border-t border-border pt-4 text-center">
              <Link
                href="/admin/login"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-muted transition-colors hover:text-emerald"
              >
                <ArrowLeft className="h-4 w-4" /> Back to Admin Login
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
