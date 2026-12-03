import Image from "next/image";
import { BarChart3, Link2, MousePointerClick, Share2, Star, TrendingUp, type LucideIcon } from "lucide-react";
import Button from "@/components/ui/Button";
import { getContent } from "@/lib/server-lang";

const icons: LucideIcon[] = [Link2, TrendingUp, MousePointerClick, Share2, BarChart3];

export default async function Hero() {
  const { c, href } = await getContent();
  const t = c.ui.hero;
  const slide = t.slides[0];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-mist to-white">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
      <div className="container-x relative grid items-center gap-14 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand">{slide.eyebrow}</p>
          <h1 className="mt-5 text-[2.5rem] font-extrabold leading-[1.08] sm:text-6xl">
            <span className="block">{slide.title[0]}</span>
            <span className="text-gradient block pb-1">{slide.title[1]}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{slide.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={href("/contact")}>{t.primary}</Button>
            <Button href={href("/#audit")} variant="outline">
              {c.ui.audit.badge}
            </Button>
          </div>
          <p className="mt-8 flex items-center gap-2 text-sm text-muted">
            <span className="flex">
              {[0, 1, 2, 3, 4].map((k) => (
                <Star key={k} className="h-4 w-4 fill-[#ffb400] text-[#ffb400]" />
              ))}
            </span>
            <b className="text-ink">4.8/5</b> {t.badge}
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute inset-0 rounded-full bg-sky/25 blur-[90px]" />
          <div className="relative rounded-[40px] border border-line bg-white p-10 shadow-[0_40px_90px_-40px_rgba(11,99,229,0.45)] sm:p-14">
            <Image src="/logo-mark.png" alt="" width={894} height={774} preload className="mx-auto h-auto w-full max-w-[260px] animate-float-slow" />
          </div>
          <ul className="relative mt-5 flex flex-wrap justify-center gap-2.5">
            {c.highlights.map((h, k) => {
              const Icon = icons[k % icons.length];
              return (
                <li key={h.k} className="flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold">
                  <Icon className="h-4 w-4 text-brand" /> {h.v}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <dl className="container-x relative pb-12">
        <div className="grid grid-cols-2 overflow-hidden rounded-[28px] bg-gradient-to-r from-[#1414c8] to-[#0670c4] text-white lg:grid-cols-4">
          {c.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse px-6 py-7 text-center">
              <dt className="mt-1 text-sm text-white/75">{s.label}</dt>
              <dd className="font-display text-4xl font-extrabold">
                {s.value}
                {s.suffix}
              </dd>
            </div>
          ))}
        </div>
      </dl>
    </section>
  );
}
