import type { Metadata } from "next";
import { Eye, Heart, Rocket } from "lucide-react";
import { getContent } from "@/lib/server-lang";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/sections/PageHero";
import About from "@/components/sections/About";
import Process from "@/components/sections/Process";
import WhyUs from "@/components/sections/WhyUs";
import Testimonials from "@/components/sections/Testimonials";
import CtaBanner from "@/components/sections/CtaBanner";
import Reveal from "@/components/ui/Reveal";

const icons = [Rocket, Eye, Heart];

export async function generateMetadata(): Promise<Metadata> {
  const { lang, c } = await getContent();
  return pageMeta(lang, "/about", c.pages.about.metaTitle, c.pages.about.metaDescription);
}

export default async function AboutPage() {
  const { c } = await getContent();
  const p = c.pages.about;
  return (
    <>
      <PageHero title={p.title} highlight={p.highlight} text={p.text} crumbs={[{ label: c.nav.about }]} />
      <About />

      <section className="bg-mist py-24">
        <div className="container-x grid gap-6 md:grid-cols-3">
          {p.values.map((v, k) => {
            const Icon = icons[k];
            return (
              <Reveal key={v.title} delay={k * 0.1}>
                <div className="group h-full rounded-[28px] border border-line bg-white p-8 transition-all duration-500 hover:-translate-y-2 hover:bg-ink hover:text-white">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand text-white transition-colors group-hover:bg-accent group-hover:text-ink">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-6 text-xl font-bold">{v.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted transition-colors group-hover:text-white/65">{v.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <Process />
      <WhyUs />
      <Testimonials />
      <div className="pt-24" />
      <CtaBanner />
    </>
  );
}
