import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { getContent } from "@/lib/server-lang";

export default async function PageHero({
  title,
  highlight,
  text,
  crumbs,
  compact = false,
}: {
  title: string;
  highlight?: string;
  text?: string;
  crumbs: { label: string; href?: string }[];
  /** Smaller heading for long H1s (city and industry pages). */
  compact?: boolean;
}) {
  const { c, href } = await getContent();
  return (
    <section className="relative overflow-hidden bg-ink pb-20 pt-20 text-white lg:pb-28 lg:pt-24">
      <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      <div className="pointer-events-none absolute -left-20 top-0 h-80 w-80 rounded-full bg-brand/40 blur-[120px]" />
      <div className="pointer-events-none absolute -right-10 bottom-0 h-72 w-72 rounded-full bg-sky/25 blur-[120px]" />
      <div className="pointer-events-none absolute right-[12%] top-16 hidden h-24 w-24 animate-float rounded-3xl border border-white/10 bg-white/5 backdrop-blur lg:block" />
      <div className="pointer-events-none absolute bottom-16 left-[8%] hidden h-14 w-14 animate-float-slow rounded-full bg-accent/80 lg:block" />

      <div className="container-x relative text-center">
        <Reveal>
          <nav className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs text-white/70 backdrop-blur">
            <Link href={href("/")} className="hover:text-accent">
              {c.ui.home}
            </Link>
            {crumbs.map((c) => (
              <span key={c.label} className="flex items-center gap-2">
                <ChevronRight className="h-3 w-3" />
                {c.href ? (
                  <Link href={c.href} className="hover:text-accent">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-accent">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
          <h1
            className={`mx-auto mt-6 max-w-4xl font-extrabold leading-[1.08] ${compact ? "text-3xl sm:text-4xl lg:text-5xl" : "text-4xl sm:text-5xl lg:text-6xl"}`}
          >
            {title} {highlight && <span className="text-gradient-accent">{highlight}</span>}
          </h1>
          {text && <p className="mx-auto mt-6 max-w-2xl text-base text-white/65 sm:text-lg">{text}</p>}
        </Reveal>
      </div>
    </section>
  );
}
