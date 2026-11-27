export const locales = ["de", "en"] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = "de";

export const isLang = (v: string): v is Lang => (locales as readonly string[]).includes(v);

/** Prefix an internal path with the language, e.g. ("de", "/about") -> "/de/about". */
export function href(lang: Lang, path = "/") {
  if (/^(https?:|mailto:|tel:)/.test(path)) return path;
  if (path === "/" || path === "") return `/${lang}`;
  if (path.startsWith("/#")) return `/${lang}${path.slice(1)}`;
  return `/${lang}${path}`;
}

/** Swap the language segment of a pathname, keeping the rest of the URL. */
export function switchLang(pathname: string, to: Lang) {
  const parts = pathname.split("/");
  if (parts[1] && isLang(parts[1])) parts[1] = to;
  else parts.splice(1, 0, to);
  return parts.join("/") || `/${to}`;
}

export const intlLocale: Record<Lang, string> = { de: "de-DE", en: "en-GB" };
