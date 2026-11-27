import type { Metadata } from "next";
import { getContent } from "@/lib/server-lang";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/sections/PageHero";
import Portfolio from "@/components/sections/Portfolio";
import Testimonials from "@/components/sections/Testimonials";
import CtaBanner from "@/components/sections/CtaBanner";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, c } = await getContent();
  return pageMeta(lang, "/portfolio", c.pages.portfolio.metaTitle, c.pages.portfolio.metaDescription);
}

export default async function PortfolioPage() {
  const { c } = await getContent();
  const p = c.pages.portfolio;
  return (
    <>
      <PageHero title={p.title} highlight={p.highlight} text={p.text} crumbs={[{ label: c.nav.portfolio }]} />
      <Portfolio showHeading={false} />
      <Testimonials />
      <div className="pt-24" />
      <CtaBanner />
    </>
  );
}
