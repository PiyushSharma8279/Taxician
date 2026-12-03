import type { Metadata } from "next";
import { Suspense } from "react";
import PageSkeleton from "@/components/sections/PageSkeleton";
import { notFound } from "next/navigation";
import { Calendar, Clock } from "lucide-react";
import { getPosts, postSlugs } from "@/lib/blog";
import { getContent } from "@/lib/server-lang";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/sections/PageHero";
import PostCard from "@/components/sections/PostCard";
import CtaBanner from "@/components/sections/CtaBanner";
import Button from "@/components/ui/Button";

export function generateStaticParams() {
  return postSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { lang } = await getContent();
  const p = getPosts(lang).find((x) => x.slug === slug);
  return p ? pageMeta(lang, `/blog/${slug}`, p.title, p.excerpt) : {};
}

export default function PostPage({ params }: PageProps<"/[lang]/blog/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PostContent params={params} />
    </Suspense>
  );
}

async function PostContent({ params }: { params: PageProps<"/[lang]/blog/[slug]">["params"] }) {
  const { slug } = await params;
  const { c, href, lang } = await getContent();
  const posts = getPosts(lang);
  const t = c.ui.blog;
  const post = posts.find((x) => x.slug === slug);
  if (!post) notFound();
  const related = posts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <PageHero title={post.title} crumbs={[{ label: c.nav.blog, href: href("/blog") }, { label: post.category }]} />

      <article className="py-20">
        <div className="container-x max-w-3xl">
          <div className="flex flex-wrap items-center gap-5 border-b border-line pb-8 text-sm text-muted">
            <span className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-brand to-sky font-display text-sm font-bold text-white">
                {post.author
                  .split(" ")
                  .map((w) => w[0])
                  .join("")}
              </span>
              <span className="font-semibold text-ink">{post.author}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" /> {post.dateLabel}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" /> {post.readTime}
            </span>
            <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand">{post.category}</span>
          </div>

          <div className={`relative mt-10 h-72 overflow-hidden rounded-[28px] bg-gradient-to-br ${post.gradient}`}>
            <div className="absolute inset-0 bg-grid opacity-50" />
          </div>

          {/* Imported posts are written in English. */}
          <div lang="en" className="mt-10 space-y-5 text-[17px] leading-[1.85] text-ink/75">
            {post.blocks.map((b, k) =>
              b.t === "h" ? (
                <h2 key={k} className="pt-4 text-2xl font-bold leading-snug text-ink">{b.x}</h2>
              ) : b.t === "li" ? (
                <p key={k} className="border-l-2 border-sky pl-4">{b.x}</p>
              ) : (
                <p key={k}>{b.x}</p>
              )
            )}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-[24px] bg-mist p-8 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-xl font-bold">{t.wantTitle}</p>
              <p className="mt-1 text-sm text-muted">{t.wantText}</p>
            </div>
            <Button href={href("/contact")}>{t.cta}</Button>
          </div>
        </div>
      </article>

      <section className="bg-mist py-20">
        <div className="container-x">
          <h2 className="text-3xl font-bold">{t.keepReading}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <PostCard key={p.slug} post={p} href={href(`/blog/${p.slug}`)} />
            ))}
          </div>
        </div>
      </section>
      <div className="pt-24" />
      <CtaBanner />
    </>
  );
}
