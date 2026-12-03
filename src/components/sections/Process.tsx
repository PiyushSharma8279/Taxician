import { getContent } from "@/lib/server-lang";
import Hl from "@/components/ui/Hl";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default async function Process() {
  const { c } = await getContent();
  const t = c.ui.process;
  return (
    <section className="relative py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={<Hl t={t.title} />}
          text={t.text}
        />

        <div className="relative mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="pointer-events-none absolute left-0 right-0 top-[52px] hidden border-t-2 border-dashed border-line lg:block" />
          {c.process.map((p, k) => (
            <Reveal key={p.step} delay={k * 0.12} className="group relative">
              <div className="relative z-10 mx-auto grid h-[104px] w-[104px] place-items-center rounded-full border-8 border-white bg-mist transition-colors duration-500 group-hover:bg-brand">
                <p.icon className="h-9 w-9 text-brand transition-colors duration-500 group-hover:text-white" />
                <span className="absolute -right-1 -top-1 grid h-9 w-9 place-items-center rounded-full bg-accent font-display text-xs font-bold text-ink">
                  {p.step}
                </span>
              </div>
              <div className="mt-6 rounded-[24px] border border-line bg-white p-6 text-center transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_25px_60px_-25px_rgba(10,10,31,0.25)]">
                <h3 className="text-xl font-bold">{p.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
