"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { useContent } from "@/components/LangProvider";
import Hl from "@/components/ui/Hl";
import { intlLocale } from "@/lib/i18n";
import SectionHeading from "@/components/ui/SectionHeading";

const gradients = ["from-brand to-sky", "from-coral to-[#ffd36b]", "from-accent-600 to-[#5ee7ff]", "from-[#ff5fa2] to-brand"];

export default function Testimonials() {
  const { c, lang } = useContent();
  const tt = c.ui.testimonials;
  const testimonials = c.testimonials;
  const [i, setI] = useState(0);
  const n = testimonials.length;

  useEffect(() => {
    const t = setTimeout(() => setI((v) => (v + 1) % n), 7000);
    return () => clearTimeout(t);
  }, [i, n]);

  const t = testimonials[i];
  const initials = (name: string) =>
    name
      .split(" ")
      .map((w) => w[0])
      .join("");

  return (
    <section className="relative overflow-hidden bg-ink py-24 text-white">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/25 blur-[150px]" />

      <div className="container-x relative">
        <SectionHeading
          dark
          eyebrow={tt.eyebrow}
          title={<Hl t={tt.title} className="text-gradient-accent" />}
        />

        <div className="mx-auto mt-14 max-w-4xl">
          <div className="glass relative rounded-[32px] p-8 sm:p-12">
            <Quote className="absolute right-8 top-8 h-16 w-16 fill-accent/10 text-accent/20" />
            <AnimatePresence mode="wait">
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.45 }}
              >
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="mt-6 font-display text-xl font-medium leading-relaxed text-white/90 sm:text-2xl">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-8 flex items-center gap-4">
                  <span className={`grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br ${gradients[i % 4]} font-display font-bold`}>
                    {initials(t.name)}
                  </span>
                  <div>
                    <p className="font-semibold">{t.name}</p>
                    <p className="text-sm text-white/55">
                      {t.role} · {t.service}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-between">
            <div className="flex gap-2">
              {testimonials.map((x, k) => (
                <button
                  key={x.name}
                  onClick={() => setI(k)}
                  aria-label={`${tt.show} ${x.name}`}
                  className={`h-2.5 rounded-full transition-all duration-500 ${k === i ? "w-10 bg-accent" : "w-2.5 bg-white/25 hover:bg-white/50"}`}
                />
              ))}
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setI((v) => (v - 1 + n) % n)}
                aria-label={tt.prev}
                className="grid h-12 w-12 place-items-center rounded-full border border-white/20 transition hover:bg-white hover:text-ink"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => setI((v) => (v + 1) % n)}
                aria-label={tt.next}
                className="grid h-12 w-12 place-items-center rounded-full bg-accent text-ink transition hover:bg-white"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 text-center sm:grid-cols-4">
          {[
            { v: "4.8/5", l: tt.stats[0] },
            { v: (1258).toLocaleString(intlLocale[lang]), l: tt.stats[1] },
            { v: "100+", l: tt.stats[2] },
            { v: "10+", l: tt.stats[3] },
          ].map((s) => (
            <div key={s.l} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="font-display text-2xl font-bold text-accent">{s.v}</p>
              <p className="mt-1 text-xs text-white/55">{s.l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
