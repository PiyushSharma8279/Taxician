"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Star, TrendingUp, Search, MousePointerClick, Trophy } from "lucide-react";
import Button from "@/components/ui/Button";
import { useContent } from "@/components/LangProvider";
import type { SiteContent } from "@/lib/content";
import { intlLocale } from "@/lib/i18n";

const slideMeta = [
  { value: "+312%", accent: "#c6f65a" },
  { value: "3.4x", accent: "#3ec7ff" },
  { value: "+86%", accent: "#ff7a59" },
];

const DURATION = 6500;

export default function Hero() {
  const { c, href, lang } = useContent();
  const t = c.ui.hero;
  const slides = t.slides.map((sl, k) => ({ ...sl, ...slideMeta[k], metric: { label: sl.metric, value: slideMeta[k].value } }));
  const [i, setI] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setI((v) => (v + 1) % slideMeta.length), DURATION);
    return () => clearTimeout(timer);
  }, [i]);

  const s = slides[i];

  return (
    <section className="relative overflow-hidden bg-ink pb-24 pt-16 text-white lg:pb-32 lg:pt-20">
      <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="pointer-events-none absolute -left-32 top-10 h-[420px] w-[420px] rounded-full bg-brand/40 blur-[130px]" />
      <div className="pointer-events-none absolute right-0 top-40 h-[380px] w-[380px] rounded-full bg-sky/25 blur-[130px]" />
      <motion.div
        className="pointer-events-none absolute bottom-0 left-1/2 h-[300px] w-[600px] -translate-x-1/2 rounded-full blur-[140px]"
        animate={{ backgroundColor: s.accent + "33" }}
        transition={{ duration: 1 }}
      />

      <div className="container-x relative grid items-center gap-16 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 py-1.5 pl-1.5 pr-4 backdrop-blur"
          >
            <div className="flex -space-x-2">
              {["from-brand to-sky", "from-coral to-[#ffd36b]", "from-accent to-[#7cf0c5]"].map((g, k) => (
                <span key={k} className={`h-7 w-7 rounded-full border-2 border-ink bg-gradient-to-br ${g}`} />
              ))}
            </div>
            <span className="flex items-center gap-1 text-xs text-white/80">
              <Star className="h-3.5 w-3.5 fill-accent text-accent" />
              <b className="text-white">4.8/5</b> {t.badge}
            </span>
          </motion.div>

          <div className="relative mt-7 min-h-[300px] sm:min-h-[280px] lg:min-h-[330px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={i}
                initial="hidden"
                animate="show"
                exit="exit"
                variants={{
                  hidden: {},
                  show: { transition: { staggerChildren: 0.08 } },
                  exit: { opacity: 0, y: -16, transition: { duration: 0.35 } },
                }}
              >
                <motion.p
                  variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
                  className="text-sm font-semibold uppercase tracking-[0.2em]"
                  style={{ color: s.accent }}
                >
                  {s.eyebrow}
                </motion.p>
                <h1 className="mt-4 text-[2.6rem] font-extrabold leading-[1.05] sm:text-6xl lg:text-[4.1rem]">
                  {s.title.map((line, k) => (
                    <span key={k} className="block overflow-hidden pb-1">
                      <motion.span
                        className={`block ${k === 1 ? "text-gradient-accent" : ""}`}
                        variants={{ hidden: { y: "110%" }, show: { y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } }}
                      >
                        {line}
                      </motion.span>
                    </span>
                  ))}
                </h1>
                <motion.p
                  variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
                  className="mt-6 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg"
                >
                  {s.text}
                </motion.p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button href={href("/contact")} variant="accent">
              {t.primary}
            </Button>
            <Button href={href("/services")} variant="outline-light">
              {t.secondary}
            </Button>
          </div>

          <div className="mt-12 flex items-center gap-3">
            {slides.map((_, k) => (
              <button
                key={k}
                onClick={() => setI(k)}
                aria-label={`${t.showSlide} ${k + 1}`}
                className="relative h-1.5 w-14 overflow-hidden rounded-full bg-white/15"
              >
                {k === i && (
                  <motion.span
                    key={`p-${i}`}
                    className="absolute inset-y-0 left-0 rounded-full bg-accent"
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: DURATION / 1000, ease: "linear" }}
                  />
                )}
                {k < i && <span className="absolute inset-0 bg-white/50" />}
              </button>
            ))}
            <span className="ml-2 font-display text-sm text-white/50">
              0{i + 1} <span className="text-white/25">/ 0{slides.length}</span>
            </span>
          </div>
        </div>

        <HeroVisual accent={s.accent} metric={s.metric} t={t} locale={intlLocale[lang]} />
      </div>
    </section>
  );
}

function HeroVisual({
  accent,
  metric,
  t,
  locale,
}: {
  accent: string;
  metric: { label: string; value: string };
  t: SiteContent["ui"]["hero"];
  locale: string;
}) {
  const n = (v: number) => v.toLocaleString(locale);
  const path = "M0 150 C 40 140, 60 120, 100 118 S 160 130, 200 96 S 260 70, 300 64 S 360 40, 420 18";
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      className="relative mx-auto w-full max-w-[540px]"
    >
      <div className="absolute -inset-6 animate-spin-slow rounded-full border border-dashed border-white/10" />

      {/* main dashboard */}
      <div className="glass relative rounded-[28px] p-6 shadow-[0_40px_120px_-30px_rgba(108,71,255,0.6)]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-coral" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#ffd36b]" />
            <span className="h-2.5 w-2.5 rounded-full bg-accent" />
          </div>
          <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] text-white/70">{t.sample}</span>
        </div>

        <div className="mt-6 flex items-end justify-between">
          <div>
            <p className="text-xs text-white/50">{metric.label}</p>
            <AnimatePresence mode="wait">
              <motion.p
                key={metric.value}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="font-display text-4xl font-bold"
                style={{ color: accent }}
              >
                {metric.value}
              </motion.p>
            </AnimatePresence>
          </div>
          <div className="flex items-center gap-1 rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">
            <TrendingUp className="h-3.5 w-3.5" /> {t.growing}
          </div>
        </div>

        <svg viewBox="0 0 420 170" className="mt-4 h-44 w-full overflow-visible">
          <defs>
            <linearGradient id="area" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor={accent} stopOpacity="0.45" />
              <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </linearGradient>
          </defs>
          {[30, 70, 110, 150].map((y) => (
            <line key={y} x1="0" x2="420" y1={y} y2={y} stroke="white" strokeOpacity="0.07" />
          ))}
          <motion.path
            d={`${path} L420 170 L0 170 Z`}
            fill="url(#area)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.6 }}
          />
          <motion.path
            key={accent}
            d={path}
            fill="none"
            stroke={accent}
            strokeWidth="3.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
          />
          <circle cx="420" cy="18" r="6" fill={accent} />
          <circle cx="420" cy="18" r="12" fill={accent} fillOpacity="0.25" />
        </svg>

        <div className="mt-4 grid grid-cols-3 gap-3">
          {[
            { k: t.stats[0], v: n(1284) },
            { k: t.stats[1], v: n(3910) },
            { k: t.stats[2], v: n(48200) },
          ].map((m) => (
            <div key={m.k} className="rounded-2xl bg-white/5 p-3">
              <p className="text-[11px] text-white/50">{m.k}</p>
              <p className="mt-1 font-display text-lg font-semibold">{m.v}</p>
            </div>
          ))}
        </div>
      </div>

      {/* floating cards */}
      <div className="absolute -left-4 -top-8 animate-float sm:-left-14">
        <div className="glass-light flex items-center gap-3 rounded-2xl px-4 py-3 text-ink shadow-xl">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand text-white">
            <Search className="h-5 w-5" />
          </span>
          <div>
            <p className="text-[11px] text-muted">{t.cardQuery}</p>
            <p className="font-display text-sm font-bold">{t.cardRanked}</p>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-10 -right-2 animate-float-slow sm:-right-10">
        <div className="flex items-center gap-3 rounded-2xl bg-accent px-4 py-3 text-ink shadow-xl">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink text-accent">
            <MousePointerClick className="h-5 w-5" />
          </span>
          <div>
            <p className="text-[11px] font-medium text-ink/60">{t.cardLeads}</p>
            <p className="font-display text-lg font-bold">+248</p>
          </div>
        </div>
      </div>

      <div className="absolute -right-3 top-1/3 hidden animate-float sm:block lg:-right-12">
        <div className="glass grid h-16 w-16 place-items-center rounded-2xl">
          <Trophy className="h-7 w-7 text-[#ffd36b]" />
        </div>
      </div>
    </motion.div>
  );
}
