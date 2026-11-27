import Link from "next/link";

export default function Logo({ light = false, href = "/" }: { light?: boolean; href?: string }) {
  return (
    <Link href={href} className="flex items-center gap-2.5" aria-label="TECH Codence">
      <span className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-brand to-[#3ec7ff]">
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 17l5-5 4 4 8-9" />
          <path d="M15 7h5v5" />
        </svg>
        <span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full bg-lime" />
      </span>
      <span className={`whitespace-nowrap font-display text-xl tracking-tight ${light ? "text-white" : "text-ink"}`}>
        <span className="font-extrabold">TECH</span> <span className="font-semibold">Codence</span>
        <span className="text-lime-600">.</span>
      </span>
    </Link>
  );
}
