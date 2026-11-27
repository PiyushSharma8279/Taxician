"use client";

import { createContext, useContext } from "react";
import { defaultLang, href as localize, type Lang } from "@/lib/i18n";
import { content } from "@/lib/content";

const LangContext = createContext<Lang>(defaultLang);

export default function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);

/** Content and a link helper for the current language, for Client Components. */
export function useContent() {
  const lang = useLang();
  return { lang, c: content[lang], href: (path?: string) => localize(lang, path) };
}
