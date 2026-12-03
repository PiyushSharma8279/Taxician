"use client";

import { motion } from "framer-motion";
import { Zap, Target, LineChart } from "lucide-react";
import { useContent } from "@/components/LangProvider";
import Hl from "@/components/ui/Hl";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const positions = [
  { pos: 1, change: "+14" },
  { pos: 2, change: "+21" },
  { pos: 3, change: "+9" },
  { pos: 4, change: "+32" },
];

export default function Strategy() {
  const { c, href } = useContent();
  const t = c.ui.strategy;
  const keywords = positions.map((p, k) => ({ ...p, k: t.keywords[k] }));
  return (
    <section className="relative overflow-hidden bg-ink py-24 text-white">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
      <div className="pointer-events-none absolute -right-40 top-20 h-[460px] w-[460px] rounded-full bg-brand/35 blur-[140px]" />

      <div className="container-x relative grid items-center gap-16 lg:grid-cols-2">
        <div>
          <SectionHeading
            dark
            align="left"
            eyebrow={t.eyebrow}
            title={<Hl t={t.title} className="text-gradient-accent" />}
            text={t.text}
          />

          <div className="mt-10 space-y-4">
            {c.strategySteps.map((b, k) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + k * 0.12 }}
                className="flex gap-5 rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent font-display text-sm font-bold text-ink">0{k + 1}</span>
                <div>
                  <p className="font-semibold">{b.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-white/60">{b.text}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { icon: Target, t: t.chips[0] },
              { icon: Zap, t: t.chips[1] },
              { icon: LineChart, t: t.chips[2] },
            ].map(({ icon: Icon, t: label }) => (
              <div key={label} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm font-medium">
                <Icon className="h-5 w-5 shrink-0 text-accent" /> {label}
              </div>
            ))}
          </div>
        </div>

        <Reveal x={30} y={0} className="relative">
          <div className="glass rounded-[28px] p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest text-white/50">{t.trackerLabel}</p>
                <p className="mt-1 font-display text-xl font-bold">{t.trackerTitle}</p>
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/70">{t.example}</span>
            </div>
            <div className="mt-6 divide-y divide-white/10">
              {keywords.map((r, k) => (
                <motion.div
                  key={r.k}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + k * 0.1 }}
                  className="flex items-center justify-between py-4"
                >
                  <div className="flex items-center gap-4">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 font-display text-sm font-bold text-accent">
                      #{r.pos}
                    </span>
                    <span className="text-sm text-white/85">{r.k}</span>
                  </div>
                  <span className="rounded-full bg-accent/15 px-2.5 py-1 text-xs font-semibold text-accent">▲ {r.change}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <Button href={href("/services/link-building")} variant="accent">
              {t.details}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
