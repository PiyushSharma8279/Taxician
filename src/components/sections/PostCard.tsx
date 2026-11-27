import Link from "next/link";
import { ArrowUpRight, Calendar, Clock } from "lucide-react";
import type { Post } from "@/lib/content";

export default function PostCard({ post, href }: { post: Post; href: string }) {
  return (
    <Link
      href={href}
      className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-white transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_70px_-30px_rgba(10,10,31,0.35)]"
    >
      <div className={`relative h-56 overflow-hidden bg-gradient-to-br ${post.gradient}`}>
        <div className="absolute inset-0 bg-grid opacity-50 transition-transform duration-700 group-hover:scale-110" />
        <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-white/20 blur-2xl" />
        <div className="absolute bottom-6 left-6 w-1/2 space-y-2 transition-transform duration-500 group-hover:translate-x-1">
          <div className="h-3 w-full rounded-full bg-white/60" />
          <div className="h-3 w-3/4 rounded-full bg-white/40" />
          <div className="h-3 w-1/2 rounded-full bg-white/25" />
        </div>
        <span className="absolute left-5 top-5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink">{post.category}</span>
        <span className="absolute bottom-5 right-5 grid h-11 w-11 place-items-center rounded-full bg-lime text-ink transition-transform duration-500 group-hover:rotate-45">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-4 text-xs text-muted">
          <span className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" /> {post.dateLabel}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" /> {post.readTime}
          </span>
        </div>
        <h3 className="mt-4 text-lg font-bold leading-snug transition-colors group-hover:text-brand">{post.title}</h3>
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">{post.excerpt}</p>
      </div>
    </Link>
  );
}
