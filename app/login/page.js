"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [redirectTo, setRedirectTo] = useState("/");
  const [cameFromProtectedPage, setCameFromProtectedPage] = useState(false);

  // "next" parametrini birbaşa window.location-dan oxuyuruq (useSearchParams
  // əvəzinə) ki, Suspense sərhədi tələb olunmasın. Yalnız "/" ilə başlayan
  // NİSBİ yollar qəbul edilir — "//evil.com" kimi protokol-nisbi ünvanlar
  // açıq yönləndirmə (open redirect) riski daşıdığı üçün rədd edilir.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const next = params.get("next");
    if (next && next.startsWith("/") && !next.startsWith("//")) {
      setRedirectTo(next);
      setCameFromProtectedPage(next !== "/");
    }
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!email || !password) {
      setError("E-poçt və şifrənizi daxil edin.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || "Giriş uğursuz oldu.");
      }

      router.push(redirectTo);
      router.refresh();
    } catch (err) {
      setError(err.message || "Giriş zamanı xəta baş verdi.");
      setLoading(false);
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <main className="flex min-h-[85vh] items-center justify-center bg-canvas px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full max-w-md"
        >
          <div className="mb-8 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-accent">
              {cameFromProtectedPage ? "Davam etmək üçün" : "Xoş gəlmisiniz"}
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-ink">
              Hesabınıza daxil olun
            </h1>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-gray-100 p-6 sm:p-8"
          >
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-ink/80"
              >
                E-poçt
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="siz@nümunə.com"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-ink placeholder:text-ink/30 outline-none transition-colors focus:border-accent"
              />
            </div>

            <div className="mt-5">
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-ink/80"
              >
                Şifrə
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 pr-16 text-ink placeholder:text-ink/30 outline-none transition-colors focus:border-accent"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-ink/40 transition-colors hover:text-ink/70"
                >
                  {showPassword ? "Gizlət" : "Göstər"}
                </button>
              </div>
            </div>

            <AnimatePresence>
              {error && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 overflow-hidden text-sm text-red-600"
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>

            <button
              type="submit"
              disabled={loading}
              aria-busy={loading}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading && (
                <svg
                  className="h-4 w-4 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-90"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                  />
                </svg>
              )}
              {loading ? "Daxil olunur…" : "Daxil ol"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-ink/50">
            Hesabınız yoxdur?{" "}
            <Link
              href="/register"
              className="font-medium text-accent hover:text-accent/80"
            >
              Qeydiyyatdan keçin
            </Link>
          </p>
        </motion.div>
      </main>
    </MotionConfig>
  );
}
