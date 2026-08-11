import Link from "next/link";
import {
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Instagram,
  Linkedin,
  Facebook,
} from "lucide-react";

const COLUMNS = [
  {
    title: "Platforma",
    links: [
      { href: "/#haqqimizda", label: "Haqqımızda" },
      { href: "/#ixtisas-secimi", label: "İxtisas Seçimi" },
      { href: "/#imtahanlar", label: "İmtahanlar" },
      { href: "/#elanlar", label: "Elanlar" },
    ],
  },
  {
    title: "Hesab",
    links: [
      { href: "/login", label: "Daxil ol" },
      { href: "/register", label: "Qeydiyyat" },
      { href: "/#elaqe", label: "Dəstək" },
    ],
  },
  {
    title: "Hüquqi",
    links: [
      { href: "/#", label: "İstifadə şərtləri" },
      { href: "/#", label: "Məxfilik siyasəti" },
      { href: "/#", label: "Cookie siyasəti" },
    ],
  },
];

const SOCIALS = [
  { href: "#", label: "Instagram", Icon: Instagram },
  { href: "#", label: "Facebook", Icon: Facebook },
  { href: "#", label: "LinkedIn", Icon: Linkedin },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="elaqe" className="relative border-t border-gray-100 bg-canvas-soft">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-6">
          {/* Brand + əlaqə */}
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 text-base font-semibold tracking-tight text-ink">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-blue-700 text-white shadow-md shadow-accent/20">
                <GraduationCap className="h-5 w-5" strokeWidth={2.25} />
              </span>
              İxtisas-seç<span className="text-accent"></span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink/50">
              Balınıza uyğun ali təhsil ixtisaslarını saniyələr içində tapmağa
              kömək edən rəqəmsal ixtisas seçimi köməkçisi.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-ink/60">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                <a href="mailto:info@ixtisas.az" className="transition-colors hover:text-ink">
                  info@ixtisassec.az
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-accent" />
                <a href="tel:+994000000000" className="transition-colors hover:text-ink">
                  +994 00 000 00 00
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-accent" />
                <span>Bakı, Azərbaycan</span>
              </li>
            </ul>
          </div>

          {/* Link sütunları */}
          {COLUMNS.map((col) => (
            <div key={col.title} className="col-span-1 lg:col-span-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink/40">
                {col.title}
              </p>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink/60 transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Alt zolaq */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-gray-100 pt-8 sm:flex-row">
          <p className="text-xs text-ink/40">
            © {year} İxtisas Seçimi Portalı. Bütün hüquqlar qorunur.
          </p>

          <div className="flex items-center gap-2">
            {SOCIALS.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 text-ink/50 transition-all hover:-translate-y-0.5 hover:border-accent/30 hover:text-accent hover:shadow-sm"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
