import type { Metadata } from "next";
import { getContent } from "@/lib/server-lang";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/sections/PageHero";
import Pricing from "@/components/sections/Pricing";
import Faq from "@/components/sections/Faq";
import Testimonials from "@/components/sections/Testimonials";
import CtaBanner from "@/components/sections/CtaBanner";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, c } = await getContent();
  return pageMeta(lang, "/pricing", c.pages.pricing.metaTitle, c.pages.pricing.metaDescription);
}

export default async function PricingPage() {
  const { c } = await getContent();
  const p = c.pages.pricing;
  return (
    <>
      <PageHero title={p.title} highlight={p.highlight} text={p.text} crumbs={[{ label: c.nav.pricing }]} />
      <Pricing />
      <Testimonials />
      <Faq />
      <div className="pt-24" />
      <CtaBanner />
    </>
  );
}
