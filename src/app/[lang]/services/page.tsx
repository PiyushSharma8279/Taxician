import type { Metadata } from "next";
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
  const { c } = await getContent();
  const p = c.pages.services;
  return (
    <>
      <PageHero title={p.title} highlight={p.highlight} text={p.text} crumbs={[{ label: c.nav.services }]} />
      <Services showHeading={false} />
      <Tools />
      <Strategy />
      <Process />
      <Faq />
      <div className="pt-24" />
      <CtaBanner />
    </>
  );
}
