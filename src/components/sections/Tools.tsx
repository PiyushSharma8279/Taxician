import { getContent } from "@/lib/server-lang";

export default async function Tools() {
  const { c } = await getContent();
  const row = [...c.highlights, ...c.highlights, ...c.highlights];
  return (
    <section className="border-y border-line py-12">
      <div className="container-x">
        <p className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-muted">{c.ui.tools.heading}</p>
      </div>
      <div className="mask-fade-x mt-8 overflow-hidden">
        <div className="flex w-max animate-marquee gap-4">
          {row.map((t, k) => (
            <span
              key={k}
              className="flex items-center gap-3 whitespace-nowrap rounded-full border border-line bg-white py-2.5 pl-3 pr-6 transition hover:border-brand"
            >
              <span className="rounded-full bg-brand-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand">{t.k}</span>
              <span className="font-display text-base font-semibold text-ink/70">{t.v}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
