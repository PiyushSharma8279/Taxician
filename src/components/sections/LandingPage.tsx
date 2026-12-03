import Link from "next/link";
import { Search } from "lucide-react";
import { getContent } from "@/lib/server-lang";
import { getLanding, landings } from "@/lib/content/landing";
import { serviceExtra } from "@/lib/content/service-extra";
import PageHero from "./PageHero";
import Services from "./Services";
import Plans from "./Plans";
import Process from "./Process";
import Faq from "./Faq";
import CtaBanner from "./CtaBanner";

/** Template for the city and industry pages. */
export default async function LandingPage({ slug }: { slug: string }) {
  const { c, href, lang } = await getContent();
  const page = getLanding(slug, lang)!;
  const related = landings.filter((l) => l.kind === page.kind && l.slug !== slug);
  const plans = serviceExtra["seo-agentur"]![lang].plans!;

  return (
    <>
      <PageHero
        title={page.title}
        text={page.intro}
        crumbs={[{ label: c.nav.services, href: href("/services") }, { label: page.title }]}
      />

      <section className="py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">{page.focusTitle}</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">{page.focus}</p>
            <p className="mt-5 text-lg leading-relaxed text-muted">{c.services[0].description}</p>
          </div>
          <div className="rounded-[28px] bg-mist p-7">
            <h3 className="text-lg font-bold">{page.searchTitle}</h3>
            <ul className="mt-5 space-y-3">
              {page.searches.map((s) => (
                <li key={s} className="flex items-center gap-3 rounded-full border border-line bg-white px-4 py-3 text-sm">
                  <Search className="h-4 w-4 shrink-0 text-brand" /> {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Services limit={6} />

      <section className="py-20">
        <div className="container-x">
          <h2 className="mb-10 text-center text-3xl font-bold sm:text-4xl">{c.ui.pricing.eyebrow}</h2>
          <Plans plans={plans} href={href("/contact")} cta={c.ui.serviceDetail.contact} />
        </div>
      </section>

      <Process />
      <Faq items={page.faqs} />

      <section className="py-16">
        <div className="container-x flex flex-wrap justify-center gap-2.5">
          {related.map((l) => (
            <Link
              key={l.slug}
              href={href(`/services/${l.slug}`)}
              className="rounded-full border border-line px-4 py-2 text-sm font-medium transition hover:border-brand hover:text-brand"
            >
              SEO {l[lang].name}
            </Link>
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
