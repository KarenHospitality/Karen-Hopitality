"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock, ShieldAlert, User } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.user) {
          router.push("/admin");
        } else {
          setCheckingSession(false);
        }
      })
      .catch(() => {
        setCheckingSession(false);
      });
  }, [router]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Login failed");
      }

      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An error occurred during login",
      );
    } finally {
      setLoading(false);
    }
  };

  if (checkingSession) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory p-4 text-ink">
        <div className="w-full max-w-sm space-y-4 rounded-[28px] border border-border bg-white p-8 text-center shadow-lg">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald p-2 shadow-md">
            <Image
              src="/brand/crest-gold.png"
              alt="Karen Hospitality"
              width={40}
              height={35}
              className="h-auto w-9"
            />
          </div>
          <div className="mx-auto h-6 w-6 animate-spin rounded-full border-2 border-emerald border-t-transparent" />
          <p className="text-xs font-bold tracking-wider uppercase text-gold-antique">
            Verifying Admin Session…
          </p>
        </div>
      </div>
    );
  }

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
            Karen Hospitality
          </h1>
          <p className="mt-1 text-xs font-bold tracking-[0.18em] uppercase text-gold-antique">
            CMS Admin Console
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

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label
              htmlFor="login-identifier"
              className="mb-2 block text-xs font-bold tracking-wider uppercase text-emerald"
            >
              Email Address or Username
            </label>
            <div className="relative">
              <User className="absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-text-subtle" />
              <input
                id="login-identifier"
                type="text"
                required
                autoComplete="username"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="Username or email address"
                className="w-full rounded-2xl border border-border-input bg-white py-3 pr-4 pl-12 text-sm font-medium text-emerald placeholder:text-text-subtle focus:border-gold focus:ring-1 focus:ring-gold focus:outline-none"
              />
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <label
                htmlFor="login-password"
                className="block text-xs font-bold tracking-wider uppercase text-emerald"
              >
                Password
              </label>
              <Link
                href="/forgot-password"
                className="text-xs font-semibold text-gold-antique hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Lock className="absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-text-subtle" />
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-2xl border border-border-input bg-white py-3 pr-11 pl-12 text-sm font-medium text-emerald placeholder:text-text-subtle focus:border-gold focus:ring-1 focus:ring-gold focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute top-1/2 right-4 -translate-y-1/2 cursor-pointer text-text-subtle transition-colors hover:text-emerald"
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="min-h-[48px] w-full cursor-pointer rounded-full bg-garnet px-4 py-3.5 text-sm font-semibold tracking-wide text-white shadow-md transition-[filter,transform] hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Authenticating…" : "Sign In to Admin Console"}
          </button>
        </form>

        <div className="mt-6 border-t border-border pt-4 text-center">
          <Link
            href="/"
            className="text-xs font-semibold text-text-muted hover:text-emerald"
          >
            ← Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
