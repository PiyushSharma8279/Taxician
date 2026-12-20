import type { Lang } from "@/lib/i18n";
import raw from "./landing-pages.json";

/*
 * Full German copy for the city and industry pages, converted from the client's Word documents
 * (one per page). Server only: the JSON is large, keep it out of Client Components.
 * Pages without a document (Hannover) and all English pages use the short template in landing.ts.
 */

export type DocBlock = { type: "p"; text: string } | { type: "ul"; items: string[] };
export type LandingDoc = {
  title: string;
  description: string;
  h1: string;
  intro: string[];
  sections: { heading: string; blocks: DocBlock[] }[];
  faqs: { q: string; a: string }[];
  cta: { heading: string; text: string[] } | null;
};

const docs = raw as Record<string, LandingDoc>;

export function getLandingDoc(slug: string, lang: Lang): LandingDoc | undefined {
  return lang === "de" ? docs[slug] : undefined;
}

/** URL-safe anchor id for a section heading. */
export const anchor = (s: string) =>
  s
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
