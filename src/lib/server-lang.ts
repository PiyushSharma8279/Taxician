import { lang as rootLang } from "next/root-params";
import { notFound } from "next/navigation";
import { href as localize, isLang, type Lang } from "@/lib/i18n";
import { content } from "@/lib/content";

/** Current language in Server Components, read from the [lang] root segment. */
export async function getLang(): Promise<Lang> {
  const l = await rootLang();
  if (!l || !isLang(l)) notFound();
  return l;
}

/** Content and a link helper for the current language, for Server Components. */
export async function getContent() {
  const lang = await getLang();
  return { lang, c: content[lang], href: (path?: string) => localize(lang, path) };
}
