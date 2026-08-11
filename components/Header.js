"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GraduationCap, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/#haqqimizda", label: "Haqqımızda" },
  { href: "/#ixtisas-secimi", label: "İxtisas Seçimi" },
  { href: "/#imtahanlar", label: "İmtahanlar" },
  { href: "/#elanlar", label: "Elanlar" },
  { href: "/#elaqe", label: "Əlaqə" },
];

export default function Header({ user }) {
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menyu açıqkən səhifə skrolunun qarşısını al
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      router.push("/");
      router.refresh();
    }
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-gray-100 bg-white/80 shadow-[0_1px_0_rgba(0,0,0,0.02)] backdrop-blur-lg"
          : "border-b border-transparent bg-white/40 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-base font-semibold tracking-tight text-ink"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-blue-700 text-white shadow-md shadow-accent/20 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
            <GraduationCap className="h-5 w-5" strokeWidth={2.25} />
          </span>
          İxtisas<span className="text-accent">.</span>
        </Link>

        {/* Naviqasiya */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative px-3.5 py-2 text-sm font-medium text-ink/60 transition-colors hover:text-ink"
            >
              {link.label}
              <span className="absolute inset-x-3.5 bottom-1 h-px scale-x-0 bg-accent transition-transform duration-300 origin-left group-hover:scale-x-100" />
            </Link>
          ))}
        </nav>

        {/* Giriş / Profil */}
        <div className="flex items-center gap-3">
          {user ? (
            <div className="hidden items-center gap-4 sm:flex">
              <span className="text-sm text-ink/60">{user.fullName}</span>
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-ink/70 shadow-sm transition-all hover:border-gray-300 hover:shadow-md disabled:opacity-50"
              >
                {loggingOut ? "Çıxılır…" : "Çıxış"}
              </button>
            </div>
          ) : (
            <div className="hidden items-center gap-3 sm:flex">
              <Link
                href="/login"
                className="text-sm font-medium text-ink/60 transition-colors hover:text-ink"
              >
                Daxil ol
              </Link>
              <Link
                href="/register"
                className="rounded-xl bg-accent px-4 py-2.5 text-sm font-medium text-white shadow-md shadow-accent/20 transition-all hover:-translate-y-0.5 hover:bg-accent/90 hover:shadow-lg hover:shadow-accent/25"
              >
                Giriş / Profil
              </Link>
            </div>
          )}

          {/* Mobil menyu düyməsi */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-ink/70 transition-colors hover:border-gray-300 md:hidden"
            aria-label={menuOpen ? "Menyunu bağla" : "Menyunu aç"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobil menyu paneli */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-gray-100 bg-white/95 backdrop-blur-lg md:hidden"
          >
            <nav className="mx-auto flex max-w-6xl flex-col px-6 py-4 sm:px-8">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-gray-50 py-3 text-sm font-medium text-ink/70 transition-colors hover:text-ink"
                >
                  {link.label}
                </Link>
              ))}

              <div className="mt-4 flex items-center gap-3">
                {user ? (
                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={loggingOut}
                    className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium text-ink/70 disabled:opacity-50"
                  >
                    {loggingOut ? "Çıxılır…" : "Çıxış"}
                  </button>
                ) : (
                  <>
                    <Link
                      href="/login"
                      onClick={() => setMenuOpen(false)}
                      className="flex-1 rounded-xl border border-gray-200 px-4 py-2.5 text-center text-sm font-medium text-ink/70"
                    >
                      Daxil ol
                    </Link>
                    <Link
                      href="/register"
                      onClick={() => setMenuOpen(false)}
                      className="flex-1 rounded-xl bg-accent px-4 py-2.5 text-center text-sm font-medium text-white shadow-md shadow-accent/20"
                    >
                      Qeydiyyat
                    </Link>
                  </>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
