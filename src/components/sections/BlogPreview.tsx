import { getContent } from "@/lib/server-lang";
import Hl from "@/components/ui/Hl";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { getPosts } from "@/lib/blog";
import PostCard from "./PostCard";

export default async function BlogPreview() {
  const { c, href, lang } = await getContent();
  const t = c.ui.blog;
  return (
    <section className="py-24">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            align="left"
            eyebrow={t.eyebrow}
            title={<Hl t={t.title} />}
          />
          <Reveal delay={0.1}>
            <Button href={href("/blog")} variant="outline">
              {t.readBlog}
            </Button>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {getPosts(lang).slice(0, 3).map((p, k) => (
            <Reveal key={p.slug} delay={k * 0.1} className="h-full">
              <PostCard post={p} href={href(`/blog/${p.slug}`)} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
