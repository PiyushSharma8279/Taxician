import Button from "@/components/ui/Button";
import { getContent } from "@/lib/server-lang";

export default async function NotFound() {
  const { c, href } = await getContent();
  const t = c.ui.notFound;
  return (
    <section className="relative grid min-h-[70vh] place-items-center overflow-hidden bg-ink py-24 text-center text-white">
      <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/40 blur-[120px]" />
      <div className="container-x relative">
        <p className="font-display text-[8rem] font-extrabold leading-none text-gradient-accent sm:text-[12rem]">404</p>
        <h1 className="mt-4 text-3xl font-bold sm:text-4xl">{t.title}</h1>
        <p className="mx-auto mt-4 max-w-md text-white/60">{t.text}</p>
        <div className="mt-8 flex justify-center">
          <Button href={href("/")} variant="accent">
            {t.back}
          </Button>
        </div>
      </div>
    </section>
  );
}
