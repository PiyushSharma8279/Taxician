"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";
import { submitForm } from "@/lib/submitForm";
import { useContent } from "@/components/LangProvider";

export default function ContactForm() {
  const { lang, c } = useContent();
  const t = c.ui.contactForm;
  const [selected, setSelected] = useState<string[]>([]);
  const [budget, setBudget] = useState(1);
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  const toggle = (s: string) => setSelected((v) => (v.includes(s) ? v.filter((x) => x !== s) : [...v, s]));

  if (state === "done") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="grid h-full place-items-center rounded-[32px] bg-ink p-12 text-center text-white"
      >
        <div>
          <CheckCircle2 className="mx-auto h-16 w-16 text-accent" />
          <h3 className="mt-6 text-3xl font-bold">{t.doneTitle}</h3>
          <p className="mt-3 text-white/60">{t.doneText}</p>
        </div>
      </motion.div>
    );
  }

  const input =
    "w-full rounded-2xl border border-line bg-mist px-5 py-4 text-sm text-ink placeholder:text-muted/70 transition focus:border-brand focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand/10";

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setState("loading");
        setError(null);
        const fd = Object.fromEntries(new FormData(e.currentTarget));
        const titles = c.services.filter((s) => selected.includes(s.slug)).map((s) => s.title);
        const err = await submitForm("contact", lang, { ...fd, services: titles, budget: t.budgets[budget] });
        if (err) {
          setError(err);
          setState("idle");
        } else setState("done");
      }}
      className="rounded-[32px] border border-line bg-white p-8 shadow-[0_40px_100px_-40px_rgba(10,10,31,0.3)] sm:p-10"
    >
      <h2 className="text-3xl font-bold">{t.title}</h2>
      <p className="mt-2 text-muted">{t.required}</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <input required name="name" autoComplete="name" placeholder={t.name} className={input} aria-label={t.name} />
        <input required name="email" type="email" autoComplete="email" placeholder={t.email} className={input} aria-label={t.email} />
        <input name="phone" type="tel" autoComplete="tel" placeholder={t.phone} className={input} aria-label={t.phone} />
        <input name="website" autoComplete="url" placeholder={t.website} className={input} aria-label={t.website} />
      </div>
      <input type="text" name="company_site" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <p className="mt-8 text-sm font-semibold">{t.needHelp}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {c.services.map((s) => {
          const on = selected.includes(s.slug);
          return (
            <button
              type="button"
              key={s.slug}
              onClick={() => toggle(s.slug)}
              aria-pressed={on}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                on ? "border-brand bg-brand text-white" : "border-line bg-white text-ink/70 hover:border-brand hover:text-brand"
              }`}
            >
              {s.title}
            </button>
          );
        })}
      </div>

      <p className="mt-8 text-sm font-semibold">{t.budget}</p>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {t.budgets.map((b, k) => (
          <button
            type="button"
            key={b}
            onClick={() => setBudget(k)}
            aria-pressed={budget === k}
            className={`rounded-2xl border py-3 text-sm font-semibold transition ${
              budget === k ? "border-ink bg-ink text-accent" : "border-line text-ink/70 hover:border-ink"
            }`}
          >
            {b}
          </button>
        ))}
      </div>

      <textarea name="message" rows={5} placeholder={t.message} className={`${input} mt-8 resize-none`} aria-label={t.message} />

      <button
        type="submit"
        disabled={state === "loading"}
        className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand py-4 font-semibold text-white shadow-[0_10px_30px_-10px_rgba(108,71,255,0.7)] transition hover:bg-brand-600 disabled:opacity-70"
      >
        {state === "loading" ? <Loader2 className="h-5 w-5 animate-spin" /> : null}
        {t.send}
        <ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" />
      </button>
      {error && (
        <p role="alert" className="mt-4 rounded-2xl bg-coral/10 px-5 py-3 text-sm font-medium text-coral">
          {error}
        </p>
      )}
    </form>
  );
}
