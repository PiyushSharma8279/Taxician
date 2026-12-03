import type { Metadata } from "next";
import { defaultLang, href, locales, type Lang } from "@/lib/i18n";

/** Title, description and hreflang alternates for a page that exists in every language. */
export function pageMeta(lang: Lang, path: string, title: string | undefined, description: string): Metadata {
  return {
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical: href(lang, path),
      languages: { ...Object.fromEntries(locales.map((l) => [l, href(l, path)])), "x-default": href(defaultLang, path) },
    },
    openGraph: { locale: lang === "de" ? "de_DE" : "en_GB", url: href(lang, path) },
  };
}
