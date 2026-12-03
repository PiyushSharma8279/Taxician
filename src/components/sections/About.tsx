import { Check, Users, Globe2 } from "lucide-react";
import { getContent } from "@/lib/server-lang";
import Hl from "@/components/ui/Hl";
import Reveal from "@/components/ui/Reveal";
import Counter from "@/components/ui/Counter";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";

export default async function About({ showStats = true }: { showStats?: boolean }) {
  const { c, href } = await getContent();
  const t = c.ui.about;
  return (
    <section className="relative overflow-hidden py-24">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2">
        <Reveal x={-30} y={0} className="relative">
          <div className="relative grid grid-cols-[1.1fr_1fr] gap-4">
            <div className="relative h-[420px] overflow-hidden rounded-[28px] bg-gradient-to-br from-ink via-ink-3 to-brand p-6 text-white">
              <div className="absolute inset-0 bg-grid opacity-60" />
              <div className="relative flex h-full flex-col justify-between">
                <div className="glass rounded-2xl p-4">
                  <p className="text-xs text-white/60">{t.chartLabel}</p>
                  <div className="mt-3 flex h-28 items-end gap-2">
                    {[30, 45, 38, 60, 52, 75, 68, 90, 100].map((h, k) => (
                      <span
                        key={k}
                        className="flex-1 rounded-t-md bg-gradient-to-t from-brand-300/40 to-accent"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <p className="font-display text-5xl font-extrabold text-accent">
                    4.8/5
                  </p>
                  <p className="mt-1 text-sm text-white/70">{t.ratingLabel}</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-4 pt-12">
              <div className="relative h-[200px] overflow-hidden rounded-[28px] bg-gradient-to-br from-accent to-[#5ee7ff] p-6">
                <Users className="h-10 w-10 text-ink" />
                <p className="mt-6 font-display text-xl font-bold leading-tight text-ink">{t.clientsCard}</p>
              </div>
              <div className="relative grid h-[200px] place-items-center overflow-hidden rounded-[28px] bg-gradient-to-br from-coral to-[#ffd36b]">
                <span className="absolute h-24 w-24 animate-pulse-ring rounded-full bg-white/40" />
                <span className="relative grid h-16 w-16 place-items-center rounded-full bg-white text-ink shadow-xl">
                  <Globe2 className="h-7 w-7" />
                </span>
                <p className="absolute bottom-4 text-sm font-semibold text-ink">{t.countries}</p>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-6 left-6 flex items-center gap-4 rounded-2xl bg-white p-4 pr-6 shadow-[0_20px_60px_-15px_rgba(10,10,31,0.3)]">
            <span className="font-display text-4xl font-extrabold text-brand">
              <Counter to={10} suffix="+" />
            </span>
            <span className="text-sm font-medium leading-tight text-muted">
              {t.years[0]}
              <br />
              {t.years[1]}
            </span>
          </div>
        </Reveal>

        <div>
          <SectionHeading
            align="left"
            eyebrow={t.eyebrow}
            title={<Hl t={t.title} />}
            text={t.text}
          />
          <Reveal delay={0.1}>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {t.points.map((p) => (
                <li key={p} className="flex items-center gap-3 text-[15px] font-medium text-ink/85">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent">
                    <Check className="h-3.5 w-3.5 text-ink" strokeWidth={3} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <Button href={href("/about")}>{t.more}</Button>
            </div>
          </Reveal>
        </div>
      </div>

      {showStats && (
        <div className="container-x mt-24">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[28px] border border-line bg-line lg:grid-cols-4">
            {c.stats.map((s, k) => (
              <Reveal key={s.label} delay={k * 0.08} className="bg-white p-8 text-center">
                <p className="font-display text-4xl font-extrabold text-ink sm:text-5xl">
                  <Counter to={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-sm text-muted">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
