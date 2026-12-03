import { pricingMeta, projectMeta, serviceMeta, statValues, processIcons, whyUsIcons } from "@/lib/data";
import type { Content } from "./types";
import { de } from "./de";
import { en } from "./en";

/** Text for one language, merged with the language-neutral data (icons, colours, prices, dates). */
function build(c: Content) {
  return {
    ...c,
    services: c.services.map((s) => ({ ...s, ...serviceMeta[s.slug] })),
    projects: c.projects.map((p) => ({ ...p, ...projectMeta[p.slug] })),
    pricing: c.pricing.map((p, k) => ({ ...p, ...pricingMeta[k] })),
    stats: c.stats.map((label, k) => ({ label, ...statValues[k] })),
    process: c.process.map((p, k) => ({ ...p, step: String(k + 1).padStart(2, "0"), icon: processIcons[k] })),
    whyUs: c.whyUs.map((w, k) => ({ ...w, icon: whyUsIcons[k] })),
  };
}

export const content = { de: build(de), en: build(en) };
export type SiteContent = (typeof content)["de"];
export type Service = SiteContent["services"][number];
export type Project = SiteContent["projects"][number];

/** Fill {placeholders} in a string. */
export const fill = (s: string, vars: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));
