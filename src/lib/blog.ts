import { intlLocale, type Lang } from "@/lib/i18n";
import raw from "@/lib/content/blog.json";

/* Blog posts imported from the previous WordPress website. Server only: keep this out of Client Components. */

export type Block = { t: string; x: string };

const gradients = ["from-brand to-sky", "from-ink to-brand", "from-[#1414c8] to-[#049fee]", "from-[#0884ec] to-accent"];

const categoryOf = (title: string) =>
  /local seo|roofer/i.test(title) ? "Local SEO"
  : /ads|ppc/i.test(title) ? "PPC"
  : /social|smo|instagram/i.test(title) ? "Social Media"
  : /web ?(site|development|design)|core web|inp\b/i.test(title) ? "Web"
  : /seo|google|ranking|keyword|snippet|schema|guest post/i.test(title) ? "SEO"
  : "Marketing";

const posts = [...raw]
  .sort((a, b) => b.date.localeCompare(a.date))
  .map((p, k) => {
    const words = p.blocks.reduce((n, b) => n + b.x.split(" ").length, 0);
    const lead = p.blocks.find((b) => b.t === "p")?.x ?? p.title;
    return {
      ...p,
      excerpt: lead.length > 180 ? `${lead.slice(0, 177).trimEnd()}…` : lead,
      category: categoryOf(p.title),
      minutes: Math.max(1, Math.round(words / 200)),
      gradient: gradients[k % gradients.length],
      author: "TECH Codence Team",
    };
  });

export const postSlugs = posts.map((p) => p.slug);

export function getPosts(lang: Lang) {
  const date = new Intl.DateTimeFormat(intlLocale[lang], { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  return posts.map((p) => ({
    ...p,
    dateLabel: date.format(new Date(p.date)),
    readTime: lang === "de" ? `${p.minutes} Min. Lesezeit` : `${p.minutes} min read`,
  }));
}
export type Post = ReturnType<typeof getPosts>[number];
