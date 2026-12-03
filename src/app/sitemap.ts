import type { MetadataRoute } from "next";
import { projectSlugs, serviceSlugs, site } from "@/lib/data";
import { postSlugs } from "@/lib/blog";
import { landingSlugs } from "@/lib/content/landing";
import { href, locales } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths: [string, number][] = [
    ["", 1],
    ...["/about", "/services", "/pricing", "/portfolio", "/blog", "/contact", "/privacy-policy", "/terms"].map((p): [string, number] => [p, 0.8]),
    ...serviceSlugs.map((s): [string, number] => [`/services/${s}`, 0.9]),
    ...landingSlugs.map((s): [string, number] => [`/services/${s}`, 0.8]),
    ...projectSlugs.map((s): [string, number] => [`/portfolio/${s}`, 0.6]),
    ...postSlugs.map((s): [string, number] => [`/blog/${s}`, 0.7]),
  ];
  return paths.flatMap(([p, priority]) =>
    locales.map((lang) => ({
      url: `${site.url}${href(lang, p || "/")}`,
      priority,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${site.url}${href(l, p || "/")}`])) },
    }))
  );
}
