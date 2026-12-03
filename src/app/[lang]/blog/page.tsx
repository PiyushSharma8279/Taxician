import type { Metadata } from "next";
import { getContent } from "@/lib/server-lang";
import { pageMeta } from "@/lib/seo";
import { getPosts } from "@/lib/blog";
import PageHero from "@/components/sections/PageHero";
import PostCard from "@/components/sections/PostCard";
import CtaBanner from "@/components/sections/CtaBanner";
import Reveal from "@/components/ui/Reveal";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, c } = await getContent();
  return pageMeta(lang, "/blog", c.pages.blog.metaTitle, c.pages.blog.metaDescription);
}

export default async function BlogPage() {
  const { c, href, lang } = await getContent();
  const p = c.pages.blog;
  return (
    <>
      <PageHero title={p.title} highlight={p.highlight} text={p.text} crumbs={[{ label: c.nav.blog }]} />
      <section className="py-24">
        <div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {getPosts(lang).map((post, k) => (
            <Reveal key={post.slug} delay={(k % 3) * 0.1} className="h-full">
              <PostCard post={post} href={href(`/blog/${post.slug}`)} />
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
