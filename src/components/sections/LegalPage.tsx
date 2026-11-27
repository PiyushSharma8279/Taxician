import { site } from "@/lib/data";
import { getContent } from "@/lib/server-lang";
import PageHero from "@/components/sections/PageHero";

export default async function LegalPage({ doc }: { doc: "privacy" | "terms" }) {
  const { c, lang } = await getContent();
  const t = c.ui.legal;
  const { title, intro, sections } = c.legal[doc];
  const updated = c.legal.updated;
  const address = lang === "de" ? "Barnerstraße 25, 22765 Hamburg" : "Barnerstraße 25, 22765 Hamburg, Germany";
  const id = (s: string) => s.toLowerCase().replace(/[^a-z0-9äöüß]+/g, "-");

  return (
    <>
      <PageHero title={title} text={`${t.updated} ${updated}`} crumbs={[{ label: title }]} />
      <section className="py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[260px_1fr]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">{t.onThisPage}</p>
            <ul className="mt-4 space-y-1 border-l border-line">
              {sections.map((s) => (
                <li key={s.title}>
                  <a href={`#${id(s.title)}`} className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-ink/70 hover:border-brand hover:text-brand">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          <article className="max-w-3xl">
            <p className="text-lg leading-relaxed text-ink/80">{intro}</p>
            {sections.map((s, k) => (
              <div key={s.title} id={id(s.title)} className="scroll-mt-28 border-t border-line pt-10 mt-10">
                <h2 className="text-2xl font-bold">
                  <span className="mr-3 font-display text-brand">{String(k + 1).padStart(2, "0")}</span>
                  {s.title}
                </h2>
                <div className="mt-4 space-y-4 leading-[1.85] text-ink/75">
                  {s.body.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>
            ))}
            <div className="mt-12 rounded-[24px] bg-mist p-8">
              <p className="font-display text-lg font-bold">{t.questions}</p>
              <p className="mt-1 text-sm text-muted">
                {t.emailUs}{" "}
                <a href={`mailto:${site.email}`} className="font-semibold text-brand">
                  {site.email}
                </a>{" "}
                {t.orWrite} {address}.
              </p>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
