"use client";

import { useState } from "react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import {
  Target,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Calendar,
  Megaphone,
  GraduationCap,
  Users,
  School,
  Award,
  ClipboardList,
  UserPlus,
  ListChecks,
} from "lucide-react";
import { GROUPS, MAX_POSSIBLE_SCORE } from "@/lib/constants";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const STATS = [
  { icon: Users, value: "12,000+", label: "Aktiv istifadəçi" },
  { icon: School, value: "35+", label: "Ali təhsil müəssisəsi" },
  { icon: GraduationCap, value: "450+", label: "İxtisas proqramı" },
  { icon: Award, value: "98%", label: "İstifadəçi məmnuniyyəti" },
];

const FEATURES = [
  {
    icon: Target,
    title: "Dəqiq Analiz",
    desc: "Balınız və qrupunuz əsasında yalnız real uyğunluq göstərən ixtisaslar hesablanır — təxmin yox, dəqiq riyazi metod.",
  },
  {
    icon: Sparkles,
    title: "Ani Nəticə",
    desc: "Formu dolduran kimi saniyələr içində uyğun ali təhsil proqramlarının tam siyahısını əldə edirsiniz.",
  },
  {
    icon: ShieldCheck,
    title: "Etibarlı Məlumat Bazası",
    desc: "Universitet, fakültə və keçid balı məlumatları müntəzəm yenilənən mərkəzləşdirilmiş bazadan gəlir.",
  },
];

const STEPS = [
  {
    icon: ClipboardList,
    title: "Balınızı daxil edin",
    desc: "İmtahanda topladığınız ümumi balı sistemə daxil edin.",
  },
  {
    icon: ListChecks,
    title: "Qrupunuzu seçin",
    desc: "Uyğun olduğunuz ixtisas qrupunu (I–IV) seçin.",
  },
  {
    icon: UserPlus,
    title: "Nəticəni görün",
    desc: "Sizə uyğun universitet və ixtisasların siyahısını dərhal əldə edin.",
  },
];

const EXAMS = [
  {
    title: "Buraxılış İmtahanı",
    period: "May – İyun",
    desc: "Orta təhsili başa vurmaq üçün keçirilən yekun dövlət imtahanı.",
  },
  {
    title: "Qəbul İmtahanı (DİM)",
    period: "İyul",
    desc: "Ali təhsil müəssisələrinə qəbul üçün keçirilən mərkəzləşdirilmiş imtahan.",
  },
  {
    title: "Magistratura Qəbulu",
    period: "Avqust – Sentyabr",
    desc: "Bakalavriatı bitirənlər üçün magistratura pilləsinə qəbul imtahanı.",
  },
];

const ANNOUNCEMENTS = [
  {
    tag: "Yeni",
    title: "2026-cı il qəbul planı elan olundu",
    desc: "Bu ilki ixtisas üzrə yerlərin sayı və qəbul şərtləri yeniləndi.",
  },
  {
    tag: "Vacib",
    title: "Sənəd qəbulu tarixləri dəqiqləşdi",
    desc: "Qeydiyyat üçün son müraciət tarixi ilə bağlı təqvim yeniləndi.",
  },
  {
    tag: "Məlumat",
    title: "Yeni ixtisaslar bazaya əlavə olundu",
    desc: "Bir sıra universitetlərin yeni açılan ixtisasları sistemə inteqrasiya edildi.",
  },
];

export default function Home() {
  const [score, setScore] = useState("");
  const [group, setGroup] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!score || Number.isNaN(Number(score))) {
      setError("Davam etmək üçün balınızı daxil edin.");
      return;
    }
    if (!group) {
      setError("Davam etmək üçün ixtisas qrupunuzu seçin.");
      return;
    }

    setError("");
    setLoading(true);
    setHasSearched(true);

    try {
      const res = await fetch("/api/recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ score: Number(score), group }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || "Naməlum xəta baş verdi.");
      }

      setResults(data.specialties);
    } catch (err) {
      setError(
        err.message ||
          "Nəticələri gətirmək mümkün olmadı. Bir az sonra yenidən cəhd edin."
      );
      setResults(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen bg-canvas">
        {/* ============ HERO ============ */}
        <section className="relative overflow-hidden bg-hero-gradient border-b border-gray-100">
          {/* Dekorativ animasiyalı blob-lar */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-accent/10 blur-3xl animate-blob"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-16 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl animate-blob-delay"
          />

          <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:items-center">
            <motion.div
              initial="hidden"
              animate="show"
              variants={stagger}
            >
              <motion.p
                variants={fadeUp}
                className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent"
              >
                <Sparkles className="h-3.5 w-3.5" />
                İxtisas Seçimi Portalı
              </motion.p>
              <motion.h1
                variants={fadeUp}
                className="text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-6xl"
              >
                Rəqəmsal <span className="text-gradient">İxtisas Seçimi</span> Dəstəyi
              </motion.h1>
              <motion.p
                variants={fadeUp}
                className="mt-5 max-w-lg text-lg leading-relaxed text-ink/60"
              >
                Topladığınız balı və qrupunuzu daxil edin — sizə uyğun ali
                təhsil proqramlarını dərhal görün.
              </motion.p>
              <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#ixtisas-secimi"
                  className="group inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-medium text-white shadow-md shadow-accent/20 transition-all hover:-translate-y-0.5 hover:bg-accent/90 hover:shadow-lg hover:shadow-accent/25"
                >
                  İxtisas Seçimi Köməkçisi
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#haqqimizda"
                  className="text-sm font-medium text-ink/60 transition-colors hover:text-ink"
                >
                  Necə işləyir?
                </a>
              </motion.div>
            </motion.div>

            {/* Animasiyalı illüstrasiya kartı */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="relative mx-auto hidden w-full max-w-sm lg:block"
            >
              <div className="animate-float rounded-2xl border border-gray-100 bg-white/80 p-6 shadow-xl shadow-accent/5 backdrop-blur">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium uppercase tracking-wide text-ink/40">
                    Uyğunluq nəticəsi
                  </span>
                  <GraduationCap className="h-5 w-5 text-accent" />
                </div>
                <p className="mt-3 text-3xl font-semibold text-ink">
                  452<span className="text-lg text-ink/30">.50</span>
                </p>
                <div className="mt-4 space-y-2">
                  {[92, 78, 61].map((v, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="h-1.5 flex-1 rounded-full bg-gray-100">
                        <div
                          className="h-1.5 rounded-full bg-accent"
                          style={{ width: `${v}%` }}
                        />
                      </div>
                      <span className="w-9 text-right font-mono text-xs text-ink/40">{v}%</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="animate-float-delay absolute -bottom-6 -left-8 flex items-center gap-2 rounded-xl border border-gray-100 bg-white px-4 py-3 shadow-lg">
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                <span className="text-sm font-medium text-ink">14 uyğun ixtisas tapıldı</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ============ STATİSTİKA ============ */}
        <section className="border-b border-gray-100">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            variants={stagger}
            className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-14 sm:px-8 lg:grid-cols-4"
          >
            {STATS.map(({ icon: Icon, value, label }) => (
              <motion.div key={label} variants={fadeUp} className="text-center lg:text-left">
                <Icon className="mx-auto h-6 w-6 text-accent lg:mx-0" />
                <p className="mt-3 font-mono text-3xl font-semibold text-ink">{value}</p>
                <p className="mt-1 text-sm text-ink/50">{label}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* ============ HAQQIMIZDA ============ */}
        <section id="haqqimizda" className="scroll-mt-24 border-b border-gray-100">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={stagger}
              className="mx-auto max-w-2xl text-center"
            >
              <motion.p variants={fadeUp} className="text-xs font-semibold uppercase tracking-wider text-accent">
                Haqqımızda
              </motion.p>
              <motion.h2 variants={fadeUp} className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Ali təhsil seçimini daha ağıllı edirik
              </motion.h2>
              <motion.p variants={fadeUp} className="mt-4 text-ink/60">
                Məqsədimiz abituriyentlərə düzgün ixtisas seçimində şəffaf,
                dəqiq və sürətli məlumat təqdim etməkdir.
              </motion.p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={stagger}
              className="mt-14 grid gap-6 sm:grid-cols-3"
            >
              {FEATURES.map(({ icon: Icon, title, desc }) => (
                <motion.div
                  key={title}
                  variants={fadeUp}
                  className="group rounded-2xl border border-gray-100 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_12px_30px_rgba(37,99,235,0.08)]"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-ink">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/55">{desc}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Necə işləyir */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={stagger}
              className="mt-20 grid gap-8 sm:grid-cols-3"
            >
              {STEPS.map(({ icon: Icon, title, desc }, i) => (
                <motion.div key={title} variants={fadeUp} className="relative text-center sm:text-left">
                  <div className="flex items-center gap-3 sm:justify-start justify-center">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-accent/20 bg-accent-soft font-mono text-sm font-semibold text-accent">
                      {i + 1}
                    </span>
                    <Icon className="h-5 w-5 text-ink/30" />
                  </div>
                  <h4 className="mt-4 text-sm font-semibold text-ink">{title}</h4>
                  <p className="mt-1.5 text-sm text-ink/50">{desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ============ İXTİSAS SEÇİMİ (kalkulyator) ============ */}
        <section id="ixtisas-secimi" className="scroll-mt-24 bg-dot-grid border-b border-gray-100">
          <div className="mx-auto max-w-2xl px-6 py-20 sm:px-8 sm:py-24">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              variants={fadeUp}
              className="mb-10 text-center"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                İxtisas Seçimi
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Uyğun ixtisasınızı tapın
              </h2>
              <p className="mt-3 text-ink/60">
                Balınızı və qrupunuzu daxil edin, nəticələr saniyələr içində qarşınızda olsun.
              </p>
            </motion.div>

            <motion.form
              onSubmit={handleSubmit}
              noValidate
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8"
            >
              <div>
                <label
                  htmlFor="score"
                  className="block text-sm font-medium text-ink/80 mb-2"
                >
                  Topladığınız bal
                </label>
                <input
                  id="score"
                  type="number"
                  inputMode="decimal"
                  step="0.01"
                  min="0"
                  max={MAX_POSSIBLE_SCORE}
                  value={score}
                  onChange={(e) => setScore(e.target.value)}
                  placeholder="Məs: 452.50"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 font-mono text-lg text-ink placeholder:text-ink/30 outline-none transition-colors focus:border-accent"
                />
              </div>

              <div className="mt-6">
                <span className="block text-sm font-medium text-ink/80 mb-2">
                  İxtisas qrupu
                </span>
                <div className="flex flex-wrap gap-2">
                  {GROUPS.map((g) => {
                    const active = group === g.value;
                    return (
                      <button
                        key={g.value}
                        type="button"
                        onClick={() => setGroup(g.value)}
                        aria-pressed={active}
                        className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                          active
                            ? "border-accent bg-accent/5 text-accent"
                            : "border-gray-200 text-ink/60 hover:border-gray-300 hover:text-ink"
                        }`}
                      >
                        {g.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence>
                {error && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden mt-4 text-sm text-red-600"
                  >
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={loading}
                aria-busy={loading}
                className="mt-6 inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-60"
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
                {loading ? "Axtarılır…" : "Uyğun ixtisasları göstər"}
              </button>
            </motion.form>

            {/* Nəticələr */}
            <div
              aria-live="polite"
              className={loading || results ? "py-14 sm:py-16" : ""}
            >
              {loading && (
                <div className="space-y-3">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="animate-pulse rounded-xl border border-gray-100 bg-white p-6"
                    >
                      <div className="mb-3 h-3 w-1/3 rounded bg-gray-100" />
                      <div className="mb-2 h-4 w-2/3 rounded bg-gray-100" />
                      <div className="h-3 w-1/4 rounded bg-gray-100" />
                    </div>
                  ))}
                </div>
              )}

              {!loading && hasSearched && results && results.length === 0 && (
                <div className="rounded-xl border border-gray-100 bg-white px-6 py-10 text-center">
                  <p className="text-ink/70">
                    Bu bal və qrup üzrə uyğun ixtisas tapılmadı.
                  </p>
                  <p className="mt-1 text-sm text-ink/40">
                    Balınızı yoxlayın və ya fərqli qrup seçin.
                  </p>
                </div>
              )}

              {!loading && results && results.length > 0 && (
                <>
                  <p className="mb-6 text-sm text-ink/40">
                    <span className="font-mono text-ink/70">
                      {results.length}
                    </span>{" "}
                    uyğun ixtisas tapıldı
                  </p>
                  <div className="space-y-3">
                    {results.map((item, i) => {
                      const minScore = Number(item.min_score);
                      const delta = minScore - Number(score);
                      const isChanceZone = delta > 0;

                      return (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.5,
                            ease: "easeOut",
                            delay: i * 0.06,
                          }}
                          className="group rounded-xl border border-gray-100 bg-white p-6 transition-all duration-300 hover:border-accent/30 hover:shadow-[0_4px_20px_rgba(0,0,0,0.04)]"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="min-w-0">
                              <p className="text-xs font-medium uppercase tracking-wide text-ink/40">
                                {item.university}
                                {item.city ? ` · ${item.city}` : ""}
                              </p>
                              <h3 className="mt-1 text-lg font-semibold text-ink">
                                {item.specialty_name}
                              </h3>
                              {item.faculty && (
                                <p className="mt-1 text-sm text-ink/50">
                                  {item.faculty}
                                </p>
                              )}
                            </div>

                            <div className="shrink-0 text-right">
                              <p className="text-[10px] uppercase tracking-wide text-ink/30">
                                Keçid balı
                              </p>
                              <p className="font-mono text-xl font-semibold text-accent">
                                {minScore.toFixed(2)}
                              </p>
                              <p className="mt-1 font-mono text-xs text-ink/35">
                                {isChanceZone
                                  ? `+${delta.toFixed(2)} şans zonası`
                                  : `${Math.abs(delta).toFixed(2)} bal ehtiyat`}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        {/* ============ İMTAHANLAR ============ */}
        <section id="imtahanlar" className="scroll-mt-24 border-b border-gray-100">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              variants={fadeUp}
              className="mx-auto max-w-2xl text-center"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                İmtahanlar
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Əsas imtahan mərhələləri
              </h2>
              <p className="mt-3 text-ink/60">
                Təhsil yolunuzdakı əsas imtahan mərhələləri haqqında qısa məlumat.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={stagger}
              className="mt-14 grid gap-6 sm:grid-cols-3"
            >
              {EXAMS.map(({ title, period, desc }) => (
                <motion.div
                  key={title}
                  variants={fadeUp}
                  className="rounded-2xl border border-gray-100 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_12px_30px_rgba(37,99,235,0.08)]"
                >
                  <div className="flex items-center justify-between">
                    <Calendar className="h-5 w-5 text-accent" />
                    <span className="rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-medium text-accent">
                      {period}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-ink">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/55">{desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ============ ELANLAR ============ */}
        <section id="elanlar" className="scroll-mt-24 border-b border-gray-100 bg-canvas-soft">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              variants={fadeUp}
              className="mx-auto max-w-2xl text-center"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                Elanlar
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Ən son yeniliklər
              </h2>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={stagger}
              className="mt-14 grid gap-6 sm:grid-cols-3"
            >
              {ANNOUNCEMENTS.map(({ tag, title, desc }) => (
                <motion.div
                  key={title}
                  variants={fadeUp}
                  className="group rounded-2xl border border-gray-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_12px_30px_rgba(37,99,235,0.08)]"
                >
                  <div className="flex items-center gap-2">
                    <Megaphone className="h-4 w-4 text-accent" />
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-accent">
                      {tag}
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-ink">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/55">{desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ============ CTA banner ============ */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent to-blue-700"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-white/10 blur-3xl animate-blob"
          />
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeUp}
            className="relative mx-auto max-w-4xl px-6 py-20 text-center sm:px-8"
          >
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Gələcəyinizə doğru ilk addımı atın
            </h2>
            <p className="mt-4 text-white/75">
              Saniyələr ərzində balınıza uyğun ixtisasları kəşf edin.
            </p>
            <a
              href="#ixtisas-secimi"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-medium text-accent shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl"
            >
              İndi Başla
              <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>
        </section>
      </main>
    </MotionConfig>
  );
}
