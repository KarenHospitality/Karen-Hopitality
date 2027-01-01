"use client";

import { Suspense, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  ShieldAlert,
} from "lucide-react";

function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";
  const email = searchParams.get("email") || "";

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, email, newPassword }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Password reset failed");
      }

      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="space-y-6 text-center">
        <div className="space-y-3 rounded-2xl border border-emerald/25 bg-mint p-5 text-sm text-emerald">
          <CheckCircle2 className="mx-auto h-12 w-12 text-emerald" />
          <h2 className="m-0 text-xl font-bold text-emerald">
            Password Updated!
          </h2>
          <p className="m-0 text-xs text-text-muted">
            Your password has been reset. You can now sign in with your new
            credentials.
          </p>
        </div>

        <Link
          href="/admin/login"
          className="flex w-full items-center justify-center gap-2 rounded-full bg-garnet px-4 py-3.5 text-sm font-semibold text-white no-underline shadow-md transition-[filter] hover:brightness-110"
        >
          <span>Go to Admin Login</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error ? (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-garnet/30 bg-garnet/10 p-4 text-sm text-garnet"
        >
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" />
          <span>{error}</span>
        </div>
      ) : null}

      <div>
        <label
          htmlFor="reset-password"
          className="mb-2 block text-xs font-bold tracking-wider uppercase text-emerald"
        >
          New Password
        </label>
        <div className="relative">
          <Lock className="absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-text-subtle" />
          <input
            id="reset-password"
            type={showPassword ? "text" : "password"}
            required
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Minimum 8 characters"
            className="w-full rounded-2xl border border-border-input bg-white py-3 pr-11 pl-12 text-sm font-medium text-emerald placeholder:text-text-subtle focus:border-gold focus:ring-1 focus:ring-gold focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setShowPassword((s) => !s)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute top-1/2 right-4 -translate-y-1/2 cursor-pointer text-text-subtle hover:text-emerald"
          >
            {showPassword ? (
              <EyeOff className="h-5 w-5" />
            ) : (
              <Eye className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      <div>
        <label
          htmlFor="reset-confirm"
          className="mb-2 block text-xs font-bold tracking-wider uppercase text-emerald"
        >
          Confirm New Password
        </label>
        <div className="relative">
          <Lock className="absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-text-subtle" />
          <input
            id="reset-confirm"
            type={showPassword ? "text" : "password"}
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm new password"
            className="w-full rounded-2xl border border-border-input bg-white py-3 pr-4 pl-12 text-sm font-medium text-emerald placeholder:text-text-subtle focus:border-gold focus:ring-1 focus:ring-gold focus:outline-none"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="min-h-[48px] w-full cursor-pointer rounded-full bg-garnet px-4 py-3.5 text-sm font-semibold tracking-wide text-white shadow-md transition-[filter,transform] hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Updating Password…" : "Save New Password & Login"}
      </button>
    </form>
  );
}

export default function ResetPasswordPage() {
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
            Create New Password
          </h1>
          <p className="mt-1 text-xs font-semibold text-text-muted">
            Choose a strong password for your Karen Hospitality account.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="p-8 text-center text-sm text-text-muted">
              Loading reset form…
            </div>
          }
        >
          <ResetPasswordForm />
        </Suspense>
      </div>
    </div>
  );
}
