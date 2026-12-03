import type { Metadata } from "next";
import { getContent } from "@/lib/server-lang";
import { pageMeta } from "@/lib/seo";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import AuditForm from "@/components/sections/AuditForm";
import Strategy from "@/components/sections/Strategy";
import Process from "@/components/sections/Process";
import WhyUs from "@/components/sections/WhyUs";
import Portfolio from "@/components/sections/Portfolio";
import Testimonials from "@/components/sections/Testimonials";
import Pricing from "@/components/sections/Pricing";
import Faq from "@/components/sections/Faq";
import Tools from "@/components/sections/Tools";
import BlogPreview from "@/components/sections/BlogPreview";
import CtaBanner from "@/components/sections/CtaBanner";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, c } = await getContent();
  return pageMeta(lang, "/", undefined, c.site.metaDescription);
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Services limit={6} />
      <About />
      <AuditForm />
      <Strategy />
      <Portfolio />
      <WhyUs />
      <Process />
      <Testimonials />
      <Pricing />
      <Tools />
      <Faq />
      <BlogPreview />
      <CtaBanner />
    </>
  );
}
