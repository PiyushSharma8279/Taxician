import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getContent } from "@/lib/server-lang";
import Hl from "@/components/ui/Hl";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

export default async function Services({ limit, showHeading = true }: { limit?: number; showHeading?: boolean }) {
  const { c, href } = await getContent();
  const t = c.ui.services;
  const list = limit ? c.services.slice(0, limit) : c.services;
  return (
    <section className="relative bg-mist py-24">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="container-x relative">
        {showHeading && (
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              align="left"
              eyebrow={t.eyebrow}
              title={<Hl t={t.title} />}
            />
            <Reveal delay={0.1}>
              <Button href={href("/services")} variant="outline">
                {t.viewAll}
              </Button>
            </Reveal>
          </div>
        )}

        <div className={`grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 ${showHeading ? "mt-14" : ""}`}>
          {list.map((s, k) => (
            <Reveal key={s.slug} delay={(k % 3) * 0.08}>
              <Link
                href={href(`/services/${s.slug}`)}
                className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-white p-8 transition-all duration-500 hover:-translate-y-2 hover:border-transparent hover:shadow-[0_30px_70px_-25px_rgba(108,71,255,0.45)]"
              >
                <div className="absolute inset-0 bg-ink opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand/0 blur-3xl transition-all duration-500 group-hover:bg-brand/50" />

                <div className="relative flex items-start justify-between">
                  <span className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${s.color} text-white shadow-lg`}>
                    <s.icon className="h-6 w-6" />
                  </span>
                  <span className="font-display text-sm font-semibold text-ink/25 transition group-hover:text-white/30">
                    0{k + 1}
                  </span>
                </div>
                <h3 className="relative mt-8 text-xl font-bold text-ink transition-colors group-hover:text-white">{s.title}</h3>
                <p className="relative mt-3 flex-1 text-[15px] leading-relaxed text-muted transition-colors group-hover:text-white/65">
                  {s.short}
                </p>
                <div className="relative mt-6 flex flex-wrap gap-2">
                  {s.features.slice(0, 3).map((f) => (
                    <span
                      key={f}
                      className="rounded-full bg-mist px-3 py-1 text-xs font-medium text-ink/70 transition-colors group-hover:bg-white/10 group-hover:text-white/80"
                    >
                      {f}
                    </span>
                  ))}
                </div>
                <span className="relative mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand transition-colors group-hover:text-accent">
                  {c.ui.learnMore}
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-50 transition-all duration-300 group-hover:rotate-45 group-hover:bg-accent group-hover:text-ink">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
