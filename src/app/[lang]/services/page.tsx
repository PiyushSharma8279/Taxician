import type { Metadata } from "next";
import Link from "next/link";
import { landings } from "@/lib/content/landing";
import { getContent } from "@/lib/server-lang";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/sections/PageHero";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import Strategy from "@/components/sections/Strategy";
import Faq from "@/components/sections/Faq";
import CtaBanner from "@/components/sections/CtaBanner";
import Tools from "@/components/sections/Tools";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, c } = await getContent();
  return pageMeta(lang, "/services", c.pages.services.metaTitle, c.pages.services.metaDescription);
}

export default async function ServicesPage() {
  const { c, href, lang } = await getContent();
  const p = c.pages.services;
  const groups = [
    { kind: "city", title: lang === "de" ? "SEO in Ihrer Stadt" : "SEO in your city" },
    { kind: "industry", title: lang === "de" ? "SEO für Ihre Branche" : "SEO for your industry" },
  ];
  return (
    <>
      <PageHero title={p.title} highlight={p.highlight} text={p.text} crumbs={[{ label: c.nav.services }]} />
      <Services showHeading={false} />
      <section className="py-20">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          {groups.map((g) => (
            <div key={g.kind} id={g.kind === "city" ? "locations" : "industries"} className="scroll-mt-28">
              <h2 className="text-2xl font-bold sm:text-3xl">{g.title}</h2>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {landings
                  .filter((l) => l.kind === g.kind)
                  .map((l) => (
                    <Link
                      key={l.slug}
                      href={href(`/services/${l.slug}`)}
                      className="rounded-full border border-line px-4 py-2 text-sm font-medium transition hover:border-brand hover:text-brand"
                    >
                      {l[lang].name}
                    </Link>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <Tools />
      <Strategy />
      <Process />
      <Faq />
      <div className="pt-24" />
      <CtaBanner />
    </>
  );
}
