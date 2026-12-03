import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { offices, site, tel } from "@/lib/data";
import { fill } from "@/lib/content";
import { getContent } from "@/lib/server-lang";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/sections/PageHero";
import ContactForm from "@/components/sections/ContactForm";
import Faq from "@/components/sections/Faq";
import Reveal from "@/components/ui/Reveal";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, c } = await getContent();
  return pageMeta(lang, "/contact", c.pages.contact.metaTitle, c.pages.contact.metaDescription);
}

export default async function ContactPage() {
  const { c } = await getContent();
  const p = c.pages.contact;
  const t = c.ui.contactPage;

  return (
    <>
      <PageHero title={p.title} highlight={p.highlight} text={p.text} crumbs={[{ label: c.nav.contact }]} />

      <section className="overflow-x-clip py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            {offices.map((o, k) => (
              <Reveal key={o.key} delay={k * 0.08}>
                <div className="rounded-[24px] border border-line bg-white p-6 transition hover:border-brand/30 hover:shadow-lg">
                  <div className="flex items-center gap-4">
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand text-white">
                      <MapPin className="h-6 w-6" />
                    </span>
                    <div>
                      <p className="text-sm text-muted">{fill(c.ui.footer.office, { country: c.offices[o.key].country })}</p>
                      <p className="font-display text-lg font-semibold">{c.offices[o.key].city}</p>
                    </div>
                  </div>
                  <p className="mt-5 text-[15px] text-ink/80">
                    {o.address}, {c.offices[o.key].country}
                  </p>
                  <a href={tel(o.phone)} className="mt-3 inline-flex items-center gap-2 font-semibold hover:text-brand">
                    <Phone className="h-4 w-4 text-brand" /> {o.phone}
                  </a>
                </div>
              </Reveal>
            ))}

            <Reveal delay={0.16}>
              <div className="grid gap-4 sm:grid-cols-2">
                <a
                  href={`mailto:${site.email}`}
                  className="group flex items-center gap-4 rounded-[24px] border border-line bg-white p-6 transition hover:border-brand/30 hover:shadow-lg"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent text-ink">
                    <Mail className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm text-muted">{t.emailUs}</span>
                    <span className="font-semibold group-hover:text-brand">{site.email}</span>
                  </span>
                </a>
                <a
                  href={tel(site.usaPhone)}
                  className="group flex items-center gap-4 rounded-[24px] border border-line bg-white p-6 transition hover:border-brand/30 hover:shadow-lg"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent text-ink">
                    <Phone className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm text-muted">{t.usa}</span>
                    <span className="font-semibold group-hover:text-brand">{site.usaPhone}</span>
                  </span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="relative h-56 overflow-hidden rounded-[24px] bg-ink">
                <div className="absolute inset-0 bg-grid" />
                <div className="absolute left-[30%] top-[20%] h-40 w-1 rotate-12 bg-white/10" />
                <div className="absolute left-0 top-1/2 h-1 w-full -rotate-6 bg-white/10" />
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                  <span className="absolute -inset-4 animate-pulse-ring rounded-full bg-accent/50" />
                  <span className="relative grid h-14 w-14 place-items-center rounded-full bg-accent text-ink shadow-xl">
                    <MapPin className="h-6 w-6" />
                  </span>
                </div>
                <p className="absolute bottom-4 left-4 rounded-full bg-white/10 px-4 py-2 text-xs text-white backdrop-blur">Hamburg · Ghaziabad</p>
              </div>
            </Reveal>
          </div>

          <Reveal x={30} y={0}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
      <Faq />
    </>
  );
}
