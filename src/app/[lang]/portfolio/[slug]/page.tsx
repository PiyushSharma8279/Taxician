import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { projectSlugs } from "@/lib/data";
import { getContent } from "@/lib/server-lang";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/sections/PageHero";
import PageSkeleton from "@/components/sections/PageSkeleton";
import CtaBanner from "@/components/sections/CtaBanner";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/portfolio/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { lang, c } = await getContent();
  const p = c.projects.find((x) => x.slug === slug);
  return p ? pageMeta(lang, `/portfolio/${slug}`, p.title, p.summary) : {};
}

export default function ProjectPage({ params }: PageProps<"/[lang]/portfolio/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}

async function ProjectContent({ params }: { params: PageProps<"/[lang]/portfolio/[slug]">["params"] }) {
  const { slug } = await params;
  const { c, href } = await getContent();
  const t = c.ui.projectDetail;
  const p = c.projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const used = c.services.filter((s) => (p.services as string[]).includes(s.slug));
  const more = c.projects.filter((x) => x.slug !== p.slug);

  return (
    <>
      <PageHero title={p.title} text={p.summary} crumbs={[{ label: c.nav.portfolio, href: href("/portfolio") }, { label: p.title }]} />

      <section className="py-24">
        <div className="container-x">
          <Reveal>
            <div className={`relative overflow-hidden rounded-[32px] bg-gradient-to-br ${p.gradient} p-8 text-white sm:p-12`}>
              <div className="absolute inset-0 bg-grid opacity-40" />
              <div className="relative flex flex-wrap items-center gap-3">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full bg-white/20 px-4 py-1.5 text-sm font-semibold backdrop-blur">
                    {t}
                  </span>
                ))}
              </div>
              <p className="relative mt-8 max-w-2xl font-display text-3xl font-bold leading-snug sm:text-4xl">{p.summary}</p>
            </div>
          </Reveal>

          <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_340px]">
            <div>
              <Reveal>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">{t.challenge}</p>
                <p className="mt-4 text-xl leading-relaxed text-ink sm:text-2xl">{p.challenge}</p>
              </Reveal>

              <Reveal>
                <p className="mt-16 text-sm font-semibold uppercase tracking-[0.18em] text-brand">{t.approach}</p>
              </Reveal>
              <div className="mt-6 space-y-4">
                {p.approach.map((a, k) => (
                  <Reveal key={a.title} delay={k * 0.08}>
                    <div className="flex gap-5 rounded-[24px] border border-line bg-white p-6 transition hover:border-brand/30 hover:shadow-lg">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ink font-display text-sm font-bold text-accent">
                        0{k + 1}
                      </span>
                      <div>
                        <h3 className="text-lg font-bold">{a.title}</h3>
                        <p className="mt-1.5 leading-relaxed text-muted">{a.text}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-[28px] border border-line bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted">{t.servicesUsed}</p>
                <ul className="mt-4 space-y-2">
                  {used.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={href(`/services/${s.slug}`)}
                        className="flex items-center justify-between rounded-2xl bg-mist px-4 py-3.5 text-sm font-semibold transition hover:bg-brand hover:text-white"
                      >
                        {s.title}
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative overflow-hidden rounded-[28px] bg-ink p-8 text-white">
                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand/60 blur-3xl" />
                <h3 className="relative text-2xl font-bold leading-snug">{t.wantTitle}</h3>
                <p className="relative mt-3 text-sm text-white/60">{t.wantText}</p>
                <Button href={href("/contact")} variant="accent" className="relative mt-6">
                  {c.ui.serviceDetail.contact}
                </Button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="bg-mist py-20">
        <div className="container-x">
          <h2 className="text-3xl font-bold">{t.more}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {more.map((x) => (
              <Link
                key={x.slug}
                href={href(`/portfolio/${x.slug}`)}
                className={`group relative block h-60 overflow-hidden rounded-[28px] bg-gradient-to-br ${x.gradient} p-6 text-white`}
              >
                <div className="absolute inset-0 bg-grid opacity-40" />
                <span className="relative flex gap-1.5">
                  {x.tags.map((t) => (
                    <span key={t} className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur">
                      {t}
                    </span>
                  ))}
                </span>
                <span className="absolute right-6 top-6 grid h-10 w-10 place-items-center rounded-full bg-white text-ink transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
                <div className="absolute inset-x-6 bottom-6">
                  <p className="font-display text-3xl font-extrabold">{x.title}</p>
                  <p className="text-sm text-white/80">{x.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <div className="pt-24" />
      <CtaBanner />
    </>
  );
}
