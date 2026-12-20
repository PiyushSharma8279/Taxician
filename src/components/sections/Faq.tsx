"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, MessageCircle } from "lucide-react";
import { site, tel } from "@/lib/data";
import { useContent } from "@/components/LangProvider";
import Hl from "@/components/ui/Hl";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

export default function Faq({ items }: { items?: { q: string; a: string }[] }) {
  const { c, href } = useContent();
  const t = c.ui.faq;
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative bg-mist py-24">
      <div className="container-x grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <SectionHeading
            align="left"
            eyebrow={t.eyebrow}
            title={<Hl t={t.title} />}
            text={t.text}
          />
          <div className="mt-10 rounded-[28px] bg-ink p-8 text-white">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent text-ink">
              <MessageCircle className="h-6 w-6" />
            </span>
            <h3 className="mt-5 text-xl font-bold">{t.stillTitle}</h3>
            <p className="mt-2 text-sm text-white/60">{t.stillText}</p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Button href={href("/contact")} variant="accent">
                {t.ask}
              </Button>
              <a href={tel(site.phone)} className="text-sm font-semibold text-white/80 hover:text-accent">
                {site.phone}
              </a>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {(items ?? c.faqs).map((f, k) => {
            const isOpen = open === k;
            return (
              <div
                key={f.q}
                className={`overflow-hidden rounded-[22px] border bg-white transition-all duration-300 ${
                  isOpen ? "border-brand/30 shadow-[0_20px_50px_-25px_rgba(108,71,255,0.45)]" : "border-line"
                }`}
              >
                <button onClick={() => setOpen(isOpen ? null : k)} className="flex w-full items-center justify-between gap-6 p-6 text-left">
                  <span className="font-display text-[17px] font-semibold">{f.q}</span>
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-full transition-all duration-300 ${
                      isOpen ? "rotate-45 bg-brand text-white" : "bg-mist text-ink"
                    }`}
                  >
                    <Plus className="h-5 w-5" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="px-6 pb-6 text-[15px] leading-relaxed text-muted">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
