export const locales = ["de", "en"] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = "de";

export const isLang = (v: string): v is Lang => (locales as readonly string[]).includes(v);

/** Public URL of an internal path: German has no prefix, e.g. ("en", "/about") -> "/en/about". */
export function href(lang: Lang, path = "/") {
  if (/^(https?:|mailto:|tel:)/.test(path)) return path;
  const p = path === "/" ? "" : path.startsWith("/#") ? path.slice(1) : path;
  if (lang === defaultLang) return p.startsWith("#") || !p ? `/${p}` : p;
  return `/${lang}${p}`;
}

/** Pathname without its language segment. */
export function stripLang(pathname: string) {
  const parts = pathname.split("/");
  if (parts[1] && isLang(parts[1])) parts.splice(1, 1);
  return parts.join("/") || "/";
}

/** The same page in another language. */
export const switchLang = (pathname: string, to: Lang) => href(to, stripLang(pathname));

export const intlLocale: Record<Lang, string> = { de: "de-DE", en: "en-GB" };
