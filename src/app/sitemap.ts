import type { MetadataRoute } from "next";
import { postSlugs, projectSlugs, serviceSlugs, site } from "@/lib/data";
import { locales } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths: [string, number][] = [
    ["", 1],
    ...["/about", "/services", "/pricing", "/portfolio", "/blog", "/contact", "/privacy-policy", "/terms"].map((p): [string, number] => [p, 0.8]),
    ...serviceSlugs.map((s): [string, number] => [`/services/${s}`, 0.9]),
    ...projectSlugs.map((s): [string, number] => [`/portfolio/${s}`, 0.6]),
    ...postSlugs.map((s): [string, number] => [`/blog/${s}`, 0.7]),
  ];
  return paths.flatMap(([p, priority]) =>
    locales.map((lang) => ({
      url: `${site.url}/${lang}${p}`,
      priority,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${site.url}/${l}${p}`])) },
    }))
  );
}
