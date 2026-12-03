import type { Metadata } from "next";
import { Suspense } from "react";
import PageSkeleton from "@/components/sections/PageSkeleton";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ArrowUpRight, FileCheck2 } from "lucide-react";
import { serviceSlugs } from "@/lib/data";
import { fill } from "@/lib/content";
import { getContent } from "@/lib/server-lang";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/sections/PageHero";
import Process from "@/components/sections/Process";
import CtaBanner from "@/components/sections/CtaBanner";
import Faq from "@/components/sections/Faq";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import LandingPage from "@/components/sections/LandingPage";
import Plans from "@/components/sections/Plans";
import { getLanding, landingSlugs } from "@/lib/content/landing";
import { serviceExtra } from "@/lib/content/service-extra";

export function generateStaticParams() {
  return [...serviceSlugs, ...landingSlugs].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { lang, c } = await getContent();
  const s = c.services.find((x) => x.slug === slug);
  const landing = getLanding(slug, lang);
  if (landing) return pageMeta(lang, `/services/${slug}`, landing.title, landing.intro);
  return s ? pageMeta(lang, `/services/${slug}`, s.title, s.short) : {};
}

export default function ServicePage({ params }: PageProps<"/[lang]/services/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ServiceContent params={params} />
    </Suspense>
  );
}

async function ServiceContent({ params }: { params: PageProps<"/[lang]/services/[slug]">["params"] }) {
  const { slug } = await params;
  const { c, href, lang } = await getContent();
  if (getLanding(slug, lang)) return <LandingPage slug={slug} />;
  const t = c.ui.serviceDetail;
  const s = c.services.find((x) => x.slug === slug);
  if (!s) notFound();
  const Icon = s.icon;
  const extra = serviceExtra[s.slug]?.[lang];

  return (
    <>
      <PageHero title={s.title} text={s.short} crumbs={[{ label: c.nav.services, href: href("/services") }, { label: s.title }]} />

      <section className="py-24">
        <div className="container-x grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div>
            <Reveal>
              <div className={`relative overflow-hidden rounded-[32px] bg-gradient-to-br ${s.color} p-10 text-white sm:p-14`}>
                <div className="absolute inset-0 bg-grid opacity-40" />
                <div className="relative flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
                  <span className="grid h-20 w-20 place-items-center rounded-3xl bg-white/20 backdrop-blur">
                    <Icon className="h-10 w-10" />
                  </span>
                  <div className="min-w-0 sm:max-w-sm sm:text-right">
                    <p className="break-words font-display text-2xl font-extrabold hyphens-auto sm:text-3xl">{s.title}</p>
                    <p className="mt-2 text-white/80">{s.short}</p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <h2 className="mt-14 text-3xl font-bold sm:text-4xl">{t.included}</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">{s.description}</p>
            </Reveal>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {s.features.map((f, k) => (
                <Reveal key={f} delay={k * 0.06}>
                  <div className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5 transition hover:border-brand/30 hover:shadow-lg">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand">
                      <Check className="h-5 w-5" strokeWidth={3} />
                    </span>
                    <span className="font-semibold">{f}</span>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <h2 className="mt-14 text-3xl font-bold sm:text-4xl">{t.whatYouGet}</h2>
            </Reveal>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {s.deliverables.map((d, k) => (
                <Reveal key={d} delay={k * 0.06}>
                  <div className="flex items-center gap-4 rounded-2xl bg-mist p-5">
                    <FileCheck2 className="h-6 w-6 shrink-0 text-accent-600" />
                    <span className="font-medium">{d}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[28px] border border-line bg-white p-6">
              <h3 className="text-lg font-bold">{t.allServices}</h3>
              <ul className="mt-4 space-y-2">
                {c.services.map((x) => (
                  <li key={x.slug}>
                    <Link
                      href={href(`/services/${x.slug}`)}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-sm font-semibold transition ${
                        x.slug === s.slug ? "bg-ink text-white" : "bg-mist text-ink hover:bg-brand hover:text-white"
                      }`}
                    >
                      {x.title}
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative overflow-hidden rounded-[28px] bg-ink p-8 text-white">
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand/60 blur-3xl" />
              <p className="relative text-xs font-semibold uppercase tracking-widest text-accent">{t.getEyebrow}</p>
              <h3 className="relative mt-3 text-2xl font-bold leading-snug">{t.getTitle}</h3>
              <p className="relative mt-3 text-sm text-white/60">{fill(t.getText, { service: s.title })}</p>
              <Button href={href("/contact")} variant="accent" className="relative mt-6">
                {t.contact}
              </Button>
            </div>
          </aside>
        </div>
      </section>

      {extra && (
        <section className="bg-mist py-20">
          <div className="container-x">
            <h2 className="mx-auto max-w-3xl text-center text-3xl font-bold sm:text-4xl">{extra.headline}</h2>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {extra.blocks.map((b) => (
                <Reveal key={b.title} className="h-full">
                  <div className="h-full rounded-[24px] border border-line bg-white p-7">
                    <h3 className="text-lg font-bold">{b.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-muted">{b.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {extra?.plans && (
        <section className="py-20">
          <div className="container-x">
            <h2 className="mb-10 text-center text-3xl font-bold sm:text-4xl">{c.ui.pricing.eyebrow}</h2>
            <Plans plans={extra.plans} href={href("/contact")} cta={t.contact} />
          </div>
        </section>
      )}

      <Process />
      <Faq items={extra?.faqs} />
      <div className="pt-24" />
      <CtaBanner />
    </>
  );
}
