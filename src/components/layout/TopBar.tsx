import Link from "next/link";
import { Mail, Phone, Sparkles } from "lucide-react";
import { offices, site, tel } from "@/lib/data";
import { getContent } from "@/lib/server-lang";
import { SocialIcon, socials } from "@/components/ui/SocialIcons";

export default async function TopBar() {
  const { c, href } = await getContent();
  return (
    <div className="hidden bg-ink text-white/70 md:block">
      <div className="container-x flex h-11 items-center justify-between text-xs">
        <div className="flex items-center gap-6">
          {offices.map((o) => (
            <a key={o.key} href={tel(o.phone)} className="flex items-center gap-2 transition hover:text-accent">
              <Phone className="h-3.5 w-3.5 text-accent" />
              <span className="uppercase text-white/45">{o.key}</span> {o.phone}
            </a>
          ))}
          <a href={`mailto:${site.email}`} className="hidden items-center gap-2 transition hover:text-accent lg:flex">
            <Mail className="h-3.5 w-3.5 text-accent" /> {site.email}
          </a>
        </div>
        <div className="flex items-center gap-5">
          <span className="hidden items-center gap-1.5 xl:flex">
            <Sparkles className="h-3.5 w-3.5 text-accent" /> {c.ui.topBar.seoCheck}
            <Link href={href("/#audit")} className="font-semibold text-accent underline-offset-4 hover:underline">
              {c.ui.topBar.free}
            </Link>
          </span>
          <div className="flex items-center gap-3">
            {socials.slice(0, 4).map((s) => (
              <a key={s.name} href={s.href} aria-label={s.label} className="transition hover:text-accent">
                <SocialIcon name={s.name} className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
