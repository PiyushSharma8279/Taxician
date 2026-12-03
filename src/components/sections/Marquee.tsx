import { getContent } from "@/lib/server-lang";

export default async function Marquee() {
  const { c } = await getContent();
  return (
    <section className="mask-fade-x overflow-hidden border-y border-line bg-white py-5">
      <div className="flex w-max animate-marquee items-center">
        {[...c.marqueeWords, ...c.marqueeWords].map((w, k) => (
          <span key={k} className="flex items-center gap-8 px-8 font-display text-lg font-semibold text-ink/50">
            {w}
            <span className="h-2 w-2 rounded-full bg-sky" />
          </span>
        ))}
      </div>
    </section>
  );
}
