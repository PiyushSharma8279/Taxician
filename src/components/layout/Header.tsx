"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowUpRight, MapPin, Building2 } from "lucide-react";
import { locales, stripLang, switchLang } from "@/lib/i18n";
import { useContent } from "@/components/LangProvider";
import Logo from "@/components/ui/Logo";
import { landings } from "@/lib/content/landing";

type MenuKey = "services" | "industries" | "locations";

function LangSwitch({ className = "" }: { className?: string }) {
  const pathname = usePathname();
  const { lang, c } = useContent();
  return (
    <div className={`flex items-center rounded-full border border-line p-1 text-xs font-bold ${className}`} role="group" aria-label={c.ui.header.switchTo}>
      {locales.map((l) => (
        <Link
          key={l}
          href={switchLang(pathname, l)}
          hrefLang={l}
          aria-current={l === lang ? "true" : undefined}
          className={`rounded-full px-2.5 py-1.5 uppercase transition ${l === lang ? "bg-ink text-white" : "text-ink/60 hover:text-brand"}`}
        >
          {l}
        </Link>
      ))}
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const { c, href, lang } = useContent();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState<MenuKey | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const nav: { label: string; href: string; menu?: MenuKey; home?: boolean }[] = [
    { label: c.nav.home, href: href("/"), home: true },
    { label: c.nav.about, href: href("/about") },
    { label: c.nav.services, href: href("/services"), menu: "services" },
    { label: c.nav.industries, href: href("/services#industries"), menu: "industries" },
    { label: c.nav.locations, href: href("/services#locations"), menu: "locations" },
    { label: c.nav.portfolio, href: href("/portfolio") },
    { label: c.nav.blog, href: href("/blog") },
    { label: c.nav.contact, href: href("/contact") },
  ];
  const current = stripLang(pathname);
  const landingKind = landings.find((l) => current === `/services/${l.slug}`)?.kind;
  const isActive = (item: (typeof nav)[number]) => {
    if (item.menu === "industries") return landingKind === "industry";
    if (item.menu === "locations") return landingKind === "city";
    if (item.menu === "services") return current.startsWith("/services") && !landingKind;
    const target = stripLang(item.href);
    return target === "/" ? current === "/" : current.startsWith(target);
  };
  /** Links shown in the industry and location menus. */
  const landingLinks = (kind: "industry" | "city") =>
    landings
      .filter((l) => l.kind === kind)
      .map((l) => ({ slug: l.slug, label: l[lang].name, href: href(`/services/${l.slug}`) }));
  const menus = {
    industries: { links: landingLinks("industry"), icon: Building2, all: href("/services#industries") },
    locations: { links: landingLinks("city"), icon: MapPin, all: href("/services#locations") },
  };
  const t = c.ui.header;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/85 shadow-[0_8px_30px_-12px_rgba(10,10,31,0.15)] backdrop-blur-xl" : "bg-white"
      }`}
    >
      <div className="container-x flex h-[76px] items-center justify-between gap-4">
        <Logo href={href("/")} />

        <nav className="hidden items-center lg:flex">
          {nav.map((item) =>
            item.menu ? (
              <div key={item.href} className="group relative">
                <Link
                  href={item.href}
                  className={`flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-2 text-[15px] font-medium transition xl:px-3.5 ${
                    isActive(item) ? "text-brand" : "text-ink/80 hover:text-brand"
                  }`}
                >
                  {item.label}
                  <ChevronDown className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180" />
                </Link>
                {item.menu === "services" ? (
                <div className="invisible absolute left-1/2 top-full w-[700px] -translate-x-1/2 translate-y-3 pt-3 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="grid grid-cols-[1fr_220px] overflow-hidden rounded-3xl border border-line bg-white shadow-[0_30px_80px_-20px_rgba(10,10,31,0.25)]">
                    <div className="grid grid-cols-2 gap-1 p-3">
                      {c.services.map((s) => (
                        <Link key={s.slug} href={href(`/services/${s.slug}`)} className="group/item flex gap-3 rounded-2xl p-3 transition hover:bg-mist">
                          <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${s.color} text-white`}>
                            <s.icon className="h-5 w-5" />
                          </span>
                          <span>
                            <span className="block text-sm font-semibold text-ink group-hover/item:text-brand">{s.title}</span>
                            <span className="mt-0.5 line-clamp-1 block text-xs text-muted">{s.short}</span>
                          </span>
                        </Link>
                      ))}
                    </div>
                    <div className="relative flex flex-col justify-between overflow-hidden bg-ink p-6 text-white">
                      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand/50 blur-3xl" />
                      <div className="relative">
                        <p className="text-xs font-semibold uppercase tracking-widest text-accent">{t.auditEyebrow}</p>
                        <p className="mt-2 font-display text-lg font-semibold leading-snug">{t.auditTitle}</p>
                      </div>
                      <Link href={href("/#audit")} className="relative mt-6 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                        {t.auditLink} <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
                ) : (
                  <MenuPanel {...menus[item.menu]} allLabel={lang === "de" ? `Alle ${item.label} ansehen` : `View all ${item.label.toLowerCase()}`} />
                )}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={`relative whitespace-nowrap rounded-full px-2 py-2 text-[15px] font-medium transition xl:px-3.5 ${
                  isActive(item) ? "text-brand" : "text-ink/80 hover:text-brand"
                } ${item.home ? "hidden xl:block" : ""}`}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center gap-3">
          <LangSwitch className="hidden sm:flex" />
          <Link
            href={href("/contact")}
            className="group hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-ink py-2.5 pl-5 pr-2.5 text-sm font-semibold text-white transition hover:bg-brand xl:inline-flex"
          >
            {t.cta}
            <span className="grid h-7 w-7 place-items-center rounded-full bg-accent text-ink transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
          <button onClick={() => setOpen(true)} className="grid h-11 w-11 place-items-center rounded-full border border-line lg:hidden" aria-label={t.openMenu}>
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              className="fixed inset-y-0 right-0 z-50 flex w-[86%] max-w-sm flex-col overflow-y-auto bg-white p-6 lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
            >
              <div className="flex items-center justify-between">
                <Logo href={href("/")} />
                <button onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center rounded-full bg-mist" aria-label={t.closeMenu}>
                  <X className="h-5 w-5" />
                </button>
              </div>
              <LangSwitch className="mt-6 self-start" />
              <nav className="mt-4 flex flex-col">
                {nav.map((item) =>
                  item.menu ? (
                    <div key={item.href} className="border-b border-line">
                      <button
                        onClick={() => setMobileMenu((v) => (v === item.menu ? null : item.menu!))}
                        aria-expanded={mobileMenu === item.menu}
                        className={`flex w-full items-center justify-between py-4 text-lg font-semibold ${isActive(item) ? "text-brand" : ""}`}
                      >
                        {item.label}
                        <ChevronDown className={`h-5 w-5 transition ${mobileMenu === item.menu ? "rotate-180" : ""}`} />
                      </button>
                      <AnimatePresence initial={false}>
                        {mobileMenu === item.menu && (
                          <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                            <div className="flex flex-col gap-1 pb-4">
                              {item.menu === "services" && (
                                <Link href={item.href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-2 text-sm font-semibold text-brand">
                                  {t.allServices}
                                </Link>
                              )}
                              {(item.menu === "services"
                                ? c.services.map((s) => ({ slug: s.slug, label: s.title, href: href(`/services/${s.slug}`) }))
                                : menus[item.menu].links
                              ).map((l) => (
                                <Link key={l.slug} href={l.href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-2 text-sm text-muted hover:bg-mist">
                                  {l.label}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`border-b border-line py-4 text-lg font-semibold ${isActive(item) ? "text-brand" : ""}`}
                    >
                      {item.label}
                    </Link>
                  )
                )}
              </nav>
              <Link
                href={href("/contact")}
                onClick={() => setOpen(false)}
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-4 font-semibold text-white"
              >
                {t.mobileCta} <ArrowUpRight className="h-4 w-4" />
              </Link>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

function MenuPanel({
  links,
  icon: Icon,
  all,
  allLabel,
}: {
  links: { slug: string; label: string; href: string }[];
  icon: typeof MapPin;
  all: string;
  allLabel: string;
}) {
  return (
    <div className="invisible absolute left-1/2 top-full w-[520px] -translate-x-1/2 translate-y-3 pt-3 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
      <div className="overflow-hidden rounded-3xl border border-line bg-white p-3 shadow-[0_30px_80px_-20px_rgba(10,10,31,0.25)]">
        <div className="grid grid-cols-2 gap-1">
          {links.map((l) => (
            <Link key={l.slug} href={l.href} className="group/item flex items-center gap-3 rounded-2xl px-3 py-2.5 transition hover:bg-mist">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand transition group-hover/item:bg-brand group-hover/item:text-white">
                <Icon className="h-4 w-4" />
              </span>
              <span className="text-sm font-semibold text-ink group-hover/item:text-brand">{l.label}</span>
            </Link>
          ))}
        </div>
        <Link href={all} className="mt-2 flex items-center justify-between rounded-2xl bg-ink px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand">
          {allLabel}
          <ArrowUpRight className="h-4 w-4 text-accent" />
        </Link>
      </div>
    </div>
  );
}
