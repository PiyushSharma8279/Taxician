import { getContent } from "@/lib/server-lang";
import Hl from "@/components/ui/Hl";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

export default async function WhyUs() {
  const { c, href } = await getContent();
  const t = c.ui.whyUs;
  return (
    <section className="relative overflow-hidden bg-mist py-24">
      <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            align="left"
            eyebrow={t.eyebrow}
            title={<Hl t={t.title} />}
            text={t.text}
          />
          <Reveal delay={0.1} className="mt-8 flex flex-wrap items-center gap-6">
            <Button href={href("/contact")}>{t.cta}</Button>
            <div className="flex items-center gap-3">
              <span className="font-display text-4xl font-extrabold text-brand">100+</span>
              <span className="text-sm leading-tight text-muted">
                {t.clients[0]}
                <br />
                {t.clients[1]}
              </span>
            </div>
          </Reveal>
        </div>

        <div className="space-y-4">
          {c.whyUs.map((w, k) => (
            <Reveal key={w.title} delay={k * 0.06}>
              <div className="group flex items-start gap-6 rounded-[24px] border border-line bg-white p-6 transition-all duration-500 hover:border-brand/30 hover:shadow-[0_25px_60px_-30px_rgba(108,71,255,0.5)] sm:p-7">
                <span className="font-display text-3xl font-extrabold text-ink/10 transition-colors group-hover:text-brand">
                  0{k + 1}
                </span>
                <div className="flex-1">
                  <h3 className="text-lg font-bold">{w.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{w.text}</p>
                </div>
                <span className="hidden h-12 w-12 shrink-0 place-items-center rounded-2xl bg-mist text-brand transition-all duration-500 group-hover:bg-accent group-hover:text-ink sm:grid">
                  <w.icon className="h-5 w-5" />
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
