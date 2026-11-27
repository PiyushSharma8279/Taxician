import type { Metadata } from "next";
import { defaultLang, locales, type Lang } from "@/lib/i18n";

/** Title, description and hreflang alternates for a page that exists in every language. */
export function pageMeta(lang: Lang, path: string, title: string | undefined, description: string): Metadata {
  const p = path === "/" ? "" : path;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical: `/${lang}${p}`,
      languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}${p}`])), "x-default": `/${defaultLang}${p}` },
    },
    openGraph: { locale: lang === "de" ? "de_DE" : "en_GB", url: `/${lang}${p}` },
  };
}
