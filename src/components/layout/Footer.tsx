import Link from "next/link";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { offices, site, tel } from "@/lib/data";
import { getContent } from "@/lib/server-lang";
import { fill } from "@/lib/content";
import Logo from "@/components/ui/Logo";
import Hl from "@/components/ui/Hl";
import { SocialIcon, socials } from "@/components/ui/SocialIcons";
import NewsletterForm from "@/components/sections/NewsletterForm";

export default async function Footer() {
  const { c, href } = await getContent();
  const t = c.ui.footer;
  const company = [
    { label: c.nav.about, href: href("/about") },
    { label: c.nav.portfolio, href: href("/portfolio") },
    { label: c.nav.pricing, href: href("/pricing") },
    { label: c.nav.blog, href: href("/blog") },
    { label: c.nav.contact, href: href("/contact") },
  ];

  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
      <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-brand/30 blur-[120px]" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-sky/20 blur-[120px]" />

      <div className="container-x relative">
        <div className="flex flex-col gap-8 border-b border-white/10 py-14 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <h3 className="text-3xl font-bold leading-tight sm:text-4xl">
              <Hl t={t.newsletterTitle} className="text-gradient-accent" />
            </h3>
            <p className="mt-3 text-white/60">{t.newsletterText}</p>
          </div>
          <NewsletterForm />
        </div>

        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.1fr_1.4fr]">
          <div>
            <Logo light href={href("/")} />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">{c.site.about}</p>
            <div className="mt-6 flex gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  aria-label={s.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/80 transition hover:border-accent hover:bg-accent hover:text-ink"
                >
                  <SocialIcon name={s.name} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-base font-semibold">{t.company}</h4>
            <ul className="mt-5 space-y-3 text-sm text-white/60">
              {company.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition hover:text-accent">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-base font-semibold">{t.ourServices}</h4>
            <ul className="mt-5 space-y-3 text-sm text-white/60">
              {c.services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link href={href(`/services/${s.slug}`)} className="transition hover:text-accent">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8">
            {offices.map((o) => (
              <div key={o.key}>
                <h4 className="text-base font-semibold">{fill(t.office, { country: c.offices[o.key].country })}</h4>
                <ul className="mt-4 space-y-3 text-sm text-white/70">
                  <li className="flex gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {o.address}, {c.offices[o.key].country}
                  </li>
                  <li>
                    <a href={tel(o.phone)} className="flex gap-3 hover:text-accent">
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {o.phone}
                    </a>
                  </li>
                </ul>
              </div>
            ))}
            <ul className="space-y-3 text-sm text-white/70">
              <li>
                <a href={`mailto:${site.email}`} className="flex gap-3 hover:text-accent">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {site.email}
                </a>
              </li>
              <li>
                <a href={tel(site.usaPhone)} className="flex gap-3 hover:text-accent">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> USA: {site.usaPhone}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <p className="pointer-events-none select-none overflow-hidden whitespace-nowrap pt-6 text-center font-display text-[13vw] font-extrabold leading-[0.85] tracking-tighter text-white/[0.04]">
          TECH CODENCE
        </p>
        <div className="container-x relative flex flex-col items-center justify-between gap-3 pb-6 text-xs text-white/50 sm:flex-row">
          <p>{t.copyright}</p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link href={href("/terms")} className="hover:text-accent">
              {t.terms}
            </Link>
            <Link href={href("/privacy-policy")} className="hover:text-accent">
              {t.privacy}
            </Link>
            <Link href={href("/contact")} className="inline-flex items-center gap-1 hover:text-accent">
              {t.contact} <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
