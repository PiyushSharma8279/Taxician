import Link from "next/link";
import { ArrowUpRight, Check, Mail, Search } from "lucide-react";
import { site } from "@/lib/data";
import { getContent } from "@/lib/server-lang";
import { getLanding, landings } from "@/lib/content/landing";
import { anchor, getLandingDoc, type LandingDoc } from "@/lib/content/landing-docs";
import Button from "@/components/ui/Button";
import PageHero from "./PageHero";
import Services from "./Services";
import Process from "./Process";
import Faq from "./Faq";
import CtaBanner from "./CtaBanner";

/** Template for the city and industry pages. German pages show the client's full copy when there is a document for them. */
export default async function LandingPage({ slug }: { slug: string }) {
  const { c, href, lang } = await getContent();
  const page = getLanding(slug, lang)!;
  const doc = getLandingDoc(slug, lang);
  const related = landings.filter((l) => l.kind === page.kind && l.slug !== slug);
  const group = page.kind === "city" ? c.nav.locations : c.nav.industries;
  const crumbs = [{ label: c.nav.services, href: href("/services") }, { label: page.name }];

  const relatedLinks = (
    <section className="py-16">
      <div className="container-x text-center">
        <h2 className="text-2xl font-bold sm:text-3xl">{group}</h2>
        <div className="mt-8 flex flex-wrap justify-center gap-2.5">
          {related.map((l) => (
            <Link
              key={l.slug}
              href={href(`/services/${l.slug}`)}
              className="rounded-full border border-line px-4 py-2 text-sm font-medium transition hover:border-brand hover:text-brand"
            >
              SEO {l.kind === "industry" ? (lang === "de" ? "für " : "for ") : ""}
              {l[lang].name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );

  if (doc) return <DocPage doc={doc} crumbs={crumbs} searches={page.searches} relatedLinks={relatedLinks} />;

  return (
    <>
      <PageHero title={page.title} text={page.intro} crumbs={crumbs} />

      <section className="py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">{page.focusTitle}</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">{page.focus}</p>
            <p className="mt-5 text-lg leading-relaxed text-muted">{c.services[0].description}</p>
          </div>
          <SearchesCard title={page.searchTitle} searches={page.searches} />
        </div>
      </section>

      <Services limit={6} />
      <Process />
      <Faq items={page.faqs} />
      {relatedLinks}
      <CtaBanner />
    </>
  );
}

function SearchesCard({ title, searches }: { title: string; searches: string[] }) {
  return (
    <div className="rounded-[28px] bg-mist p-7">
      <h3 className="text-lg font-bold">{title}</h3>
      <ul className="mt-5 space-y-3">
        {searches.map((s) => (
          <li key={s} className="flex items-center gap-3 rounded-full border border-line bg-white px-4 py-3 text-sm">
            <Search className="h-4 w-4 shrink-0 text-brand" /> {s}
          </li>
        ))}
      </ul>
    </div>
  );
}

async function DocPage({
  doc,
  crumbs,
  searches,
  relatedLinks,
}: {
  doc: LandingDoc;
  crumbs: { label: string; href?: string }[];
  searches: string[];
  relatedLinks: React.ReactNode;
}) {
  const { href } = await getContent();
  const colon = doc.h1.indexOf(": ");
  const [title, highlight] = colon > 0 ? [doc.h1.slice(0, colon + 1), doc.h1.slice(colon + 2)] : [doc.h1, undefined];
  const [lead, ...intro] = doc.intro;

  return (
    <>
      <PageHero title={title} highlight={highlight} crumbs={crumbs} compact />

      <section className="py-20">
        <div className="container-x grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_320px]">
          <article className="max-w-3xl">
            <p className="text-xl font-medium leading-relaxed text-ink">{lead}</p>
            {intro.map((p) => (
              <p key={p} className="mt-5 text-lg leading-relaxed text-muted">
                {p}
              </p>
            ))}

            {doc.sections.map((s) => (
              <div key={s.heading} id={anchor(s.heading)} className="mt-14 scroll-mt-28">
                <h2 className="text-2xl font-bold sm:text-3xl">{s.heading}</h2>
                {s.blocks.map((b, k) =>
                  b.type === "p" ? (
                    <p key={k} className="mt-4 text-[17px] leading-[1.8] text-ink/75">
                      {b.text}
                    </p>
                  ) : (
                    <ul key={k} className="mt-5 space-y-3">
                      {b.items.map((item) => (
                        <li key={item} className="flex gap-3 rounded-2xl border border-line bg-white p-4 text-[15px] leading-relaxed text-ink/80">
                          <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-ink">
                            <Check className="h-3.5 w-3.5" strokeWidth={3} />
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  )
                )}
              </div>
            ))}
          </article>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <nav className="hidden rounded-[28px] border border-line bg-white p-6 lg:block" aria-label="Auf dieser Seite">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted">Auf dieser Seite</p>
              <ul className="mt-4 space-y-1 border-l border-line">
                {doc.sections.map((s) => (
                  <li key={s.heading}>
                    <a
                      href={`#${anchor(s.heading)}`}
                      className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-ink/70 hover:border-brand hover:text-brand"
                    >
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="relative overflow-hidden rounded-[28px] bg-ink p-7 text-white">
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand/60 blur-3xl" />
              <p className="relative text-xs font-semibold uppercase tracking-widest text-accent">Kostenlose Ersteinschätzung</p>
              <p className="relative mt-3 text-xl font-bold leading-snug">Ehrliche Einschätzung zu Ihrer Website – schriftlich und unverbindlich.</p>
              <Button href={href("/contact")} variant="accent" className="relative mt-6">
                Kontakt aufnehmen
              </Button>
            </div>
            <SearchesCard title="Beispiele für Suchanfragen" searches={searches} />
          </aside>
        </div>
      </section>

      <Faq items={doc.faqs} />

      {doc.cta && (
        <section className="pt-20">
          <div className="container-x">
            <div className="relative overflow-hidden rounded-[36px] bg-ink px-8 py-14 text-white sm:px-14">
              <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
              <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand/50 blur-3xl" />
              <div className="relative grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
                <div>
                  <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">{doc.cta.heading}</h2>
                  {doc.cta.text.map((t) => (
                    <p key={t} className="mt-4 max-w-xl text-lg text-white/70">
                      {t}
                    </p>
                  ))}
                </div>
                <div className="flex flex-col gap-4 lg:items-end">
                  <Button href={href("/contact")} variant="accent" className="px-8 py-5 text-base">
                    Anfrage senden
                  </Button>
                  <a href={`mailto:${site.email}`} className="inline-flex items-center gap-3 font-semibold text-white/80 hover:text-accent">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-accent">
                      <Mail className="h-4 w-4" />
                    </span>
                    {site.email}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {relatedLinks}
    </>
  );
}
