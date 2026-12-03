"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Globe, Mail, Loader2, CheckCircle2, Gauge } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import Hl from "@/components/ui/Hl";
import { submitForm } from "@/lib/submitForm";
import { fill } from "@/lib/content";
import { useContent } from "@/components/LangProvider";

export default function AuditForm() {
  const { lang, c } = useContent();
  const t = c.ui.audit;
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const [url, setUrl] = useState("");
  const [error, setError] = useState<string | null>(null);

  return (
    <section id="audit" className="relative scroll-mt-28 py-20">
      <div className="container-x">
        <Reveal className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-brand via-[#7b5cff] to-[#00d4ff] p-8 text-white sm:p-12 lg:p-14">
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
          <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-white/20 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_1.15fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em]">
                <Gauge className="h-4 w-4" /> {t.badge}
              </span>
              <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
                <Hl t={t.title} className="text-accent" />
              </h2>
              <p className="mt-4 max-w-md text-white/75">{t.text}</p>
            </div>

            {state === "done" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-4 rounded-3xl bg-white p-6 text-ink"
              >
                <CheckCircle2 className="h-12 w-12 shrink-0 text-accent-600" />
                <div>
                  <p className="font-display text-lg font-bold">{t.doneTitle}</p>
                  <p className="text-sm text-muted">{fill(t.doneText, { url: url || t.yourWebsite })}</p>
                </div>
              </motion.div>
            ) : (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  setState("loading");
                  setError(null);
                  const err = await submitForm("audit", lang, Object.fromEntries(new FormData(e.currentTarget)));
                  if (err) {
                    setError(err);
                    setState("idle");
                  } else setState("done");
                }}
                className="grid gap-3 rounded-3xl bg-white p-3 sm:grid-cols-2"
              >
                <label className="flex items-center gap-3 rounded-2xl bg-mist px-4">
                  <Globe className="h-5 w-5 shrink-0 text-brand" />
                  <input
                    required
                    name="website"
                    aria-label={t.websiteLabel}
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder={lang === "de" ? "ihrewebsite.de" : "yourwebsite.com"}
                    className="w-full bg-transparent py-4 text-sm text-ink placeholder:text-muted/70 focus:outline-none"
                  />
                </label>
                <label className="flex items-center gap-3 rounded-2xl bg-mist px-4">
                  <Mail className="h-5 w-5 shrink-0 text-brand" />
                  <input
                    required
                    name="email"
                    type="email"
                    autoComplete="email"
                    aria-label={t.emailLabel}
                    placeholder={lang === "de" ? "sie@unternehmen.de" : "you@company.com"}
                    className="w-full bg-transparent py-4 text-sm text-ink placeholder:text-muted/70 focus:outline-none"
                  />
                </label>
                <button
                  type="submit"
                  disabled={state === "loading"}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-ink px-6 py-4 text-sm font-semibold text-white transition hover:bg-ink-3 disabled:opacity-70 sm:col-span-2"
                >
                  {state === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                  {t.submit}
                </button>
                <input type="text" name="company_site" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                {error && (
                  <p role="alert" className="rounded-2xl bg-coral/10 px-4 py-3 text-sm font-medium text-coral sm:col-span-2">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
