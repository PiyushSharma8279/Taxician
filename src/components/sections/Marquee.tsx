import { Sparkle } from "lucide-react";
import { getContent } from "@/lib/server-lang";

export default async function Marquee() {
  const { c } = await getContent();
  const words = [...c.marqueeWords, ...c.marqueeWords];
  return (
    <section className="relative z-10 -mt-10 overflow-hidden py-6">
      <div className="-rotate-2 bg-accent py-5 shadow-[0_20px_50px_-20px_rgba(10,10,31,0.4)]">
        <div className="flex w-max animate-marquee items-center">
          {words.map((w, k) => (
            <span key={k} className="flex items-center gap-8 px-8 font-display text-2xl font-bold uppercase text-ink sm:text-3xl">
              {w}
              <Sparkle className="h-6 w-6 fill-ink" />
            </span>
          ))}
        </div>
      </div>
      <div className="-mt-[70px] rotate-2 bg-ink py-4 opacity-95">
        <div className="flex w-max animate-marquee-rev items-center">
          {words.map((w, k) => (
            <span key={k} className="flex items-center gap-8 px-8 font-display text-xl font-semibold uppercase text-white/80">
              {w}
              <span className="h-2 w-2 rounded-full bg-accent" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
