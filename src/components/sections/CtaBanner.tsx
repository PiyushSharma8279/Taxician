import { Phone } from "lucide-react";
import { site, tel } from "@/lib/data";
import { getContent } from "@/lib/server-lang";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";

export default async function CtaBanner() {
  const { c, href } = await getContent();
  const t = c.ui.cta;
  return (
    <section className="pb-24 pt-4">
      <div className="container-x">
        <Reveal className="relative overflow-hidden rounded-[36px] bg-accent px-8 py-14 sm:px-14 lg:py-20">
          <div className="pointer-events-none absolute inset-0 bg-grid-dark" />
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 animate-spin-slow rounded-full border-[40px] border-dashed border-ink/10" />
          <div className="pointer-events-none absolute -bottom-20 left-1/3 h-60 w-60 rounded-full bg-[#5ee7ff] blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="text-4xl font-extrabold leading-[1.05] text-ink sm:text-5xl lg:text-6xl">
                {t.title}
              </h2>
              <p className="mt-5 max-w-xl text-lg text-ink/70">
                {t.text}
              </p>
            </div>
            <div className="flex flex-col gap-4 lg:items-end">
              <Button href={href("/contact")} variant="dark" className="px-8 py-5 text-base">
                {t.button}
              </Button>
              <a href={tel(site.phone)} className="inline-flex items-center gap-3 font-semibold text-ink">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-ink text-accent">
                  <Phone className="h-4 w-4" />
                </span>
                {t.orCall} {site.phone}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
