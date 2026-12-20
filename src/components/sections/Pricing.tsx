import Link from "next/link";
import { Check, ArrowUpRight, Sparkles } from "lucide-react";
import { getContent } from "@/lib/server-lang";
import { fill } from "@/lib/content";
import { intlLocale } from "@/lib/i18n";
import Hl from "@/components/ui/Hl";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

export default async function Pricing() {
  const { c, href, lang } = await getContent();
  const t = c.ui.pricing;
  const fmt = (n: number) => new Intl.NumberFormat(intlLocale[lang], { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
  return (
    <section className="relative py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={<Hl t={t.title} />}
          text={t.text}
        />

        <div className="mx-auto mt-14 grid max-w-4xl items-stretch gap-6 md:grid-cols-2">
          {c.pricing.map((p, k) => {
            const pop = p.popular;
            return (
              <Reveal key={p.name} delay={k * 0.1} className="h-full">
                <div
                  className={`relative flex h-full flex-col overflow-hidden rounded-[30px] p-8 transition-all duration-500 hover:-translate-y-2 sm:p-10 ${
                    pop
                      ? "bg-ink text-white shadow-[0_40px_100px_-30px_rgba(108,71,255,0.7)]"
                      : "border border-line bg-white hover:shadow-[0_30px_70px_-30px_rgba(10,10,31,0.3)]"
                  }`}
                >
                  {pop && <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand/50 blur-3xl" />}
                  <div className="relative flex flex-wrap items-center gap-2">
                    <h3 className="mr-auto text-xl font-bold">{p.name}</h3>
                    {pop && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-white">
                        <Sparkles className="h-3.5 w-3.5 text-accent" /> {t.popular}
                      </span>
                    )}
                    <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-ink">{fill(t.save, { n: p.save })}</span>
                  </div>
                  <p className={`relative mt-2 text-sm ${pop ? "text-white/60" : "text-muted"}`}>{p.desc}</p>
                  <div className="relative mt-8 flex items-end gap-1">
                    <span className="font-display text-5xl font-extrabold">{fmt(p.monthly)}</span>
                    <span className={`mb-2 text-sm ${pop ? "text-white/50" : "text-muted"}`}>{t.perMonth}</span>
                  </div>

                  <ul className={`relative mt-8 flex-1 space-y-4 border-t pt-8 ${pop ? "border-white/10" : "border-line"}`}>
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-[15px]">
                        <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${pop ? "bg-accent text-ink" : "bg-brand-50 text-brand"}`}>
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                        <span className={pop ? "text-white/85" : "text-ink/80"}>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={href("/contact")}
                    className={`group relative mt-10 inline-flex items-center justify-center gap-2 rounded-full py-4 text-sm font-semibold transition ${
                      pop ? "bg-accent text-ink hover:bg-white" : "bg-mist text-ink hover:bg-ink hover:text-white"
                    }`}
                  >
                    {t.buy}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-10 text-center text-sm text-muted">
          {t.custom}{" "}
          <Link href={href("/contact")} className="font-semibold text-brand underline-offset-4 hover:underline">
            {t.customLink}
          </Link>
        </p>
      </div>
    </section>
  );
}
