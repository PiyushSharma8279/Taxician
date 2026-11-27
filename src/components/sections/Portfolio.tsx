"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useContent } from "@/components/LangProvider";
import Hl from "@/components/ui/Hl";
import SectionHeading from "@/components/ui/SectionHeading";


export default function Portfolio({ showHeading = true }: { showHeading?: boolean }) {
  const { c, href } = useContent();
  const t = c.ui.portfolio;
  const projects = c.projects;
  const filters = [t.all, ...new Set(projects.flatMap((p) => p.tags))];
  const [sel, setF] = useState<string | null>(null);
  const f = sel && filters.includes(sel) ? sel : t.all;
  const list = f === t.all ? projects : projects.filter((p) => p.tags.includes(f));

  return (
    <section className="relative py-24">
      <div className="container-x">
        {showHeading && (
          <SectionHeading
            eyebrow={t.eyebrow}
            title={<Hl t={t.title} />}
            text={t.text}
          />
        )}

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {filters.map((x) => (
            <button
              key={x}
              onClick={() => setF(x)}
              className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                f === x ? "text-white" : "bg-mist text-ink/70 hover:text-ink"
              }`}
            >
              {f === x && <motion.span layoutId="pf-pill" className="absolute inset-0 rounded-full bg-ink" />}
              <span className="relative">{x}</span>
            </button>
          ))}
        </div>

        <motion.div layout className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p, k) => (
              <motion.article
                layout
                key={p.slug}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.4 }}
                className={`group relative overflow-hidden rounded-[28px] ${k % 3 === 1 ? "lg:translate-y-10" : ""}`}
              >
                <Link href={href(`/portfolio/${p.slug}`)} aria-label={`${p.title} – ${t.project}`} className={`relative block h-[360px] bg-gradient-to-br ${p.gradient} p-7`}>
                  <div className="absolute inset-0 bg-grid opacity-40" />
                  {/* mock browser */}
                  <div className="absolute inset-x-7 top-16 rounded-2xl bg-white/15 p-3 backdrop-blur-md transition-transform duration-700 group-hover:-translate-y-3 group-hover:rotate-[-2deg]">
                    <div className="flex gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-white/60" />
                      <span className="h-2 w-2 rounded-full bg-white/60" />
                      <span className="h-2 w-2 rounded-full bg-white/60" />
                    </div>
                    <div className="mt-3 space-y-2">
                      <div className="h-3 w-2/3 rounded-full bg-white/50" />
                      <div className="h-2 w-full rounded-full bg-white/25" />
                      <div className="h-2 w-5/6 rounded-full bg-white/25" />
                      <div className="mt-3 grid grid-cols-3 gap-2">
                        <div className="h-14 rounded-lg bg-white/30" />
                        <div className="h-14 rounded-lg bg-white/20" />
                        <div className="h-14 rounded-lg bg-white/30" />
                      </div>
                    </div>
                  </div>
                  <div className="relative flex items-start justify-between">
                    <span className="flex gap-1.5">
                      {p.tags.map((t) => (
                        <span key={t} className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                          {t}
                        </span>
                      ))}
                    </span>
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-ink transition-transform duration-500 group-hover:rotate-45">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>
                  <div className="absolute inset-x-5 bottom-5 rounded-2xl bg-white p-5">
                    <h3 className="text-lg font-bold leading-snug">{p.title}</h3>
                    <p className="mt-1 text-sm text-muted">{p.summary}</p>
                  </div>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
