import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { fontVars } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "404 – TECH Codence",
  description: "Seite nicht gefunden · Page not found",
};

export default function GlobalNotFound() {
  return (
    <html lang="de" className={`${fontVars} antialiased`}>
      <body>
        <main className="relative grid min-h-screen place-items-center overflow-hidden bg-ink px-4 py-24 text-center text-white">
          <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/40 blur-[120px]" />
          <div className="relative">
            <p className="font-display text-[8rem] font-extrabold leading-none text-gradient-accent sm:text-[12rem]">404</p>
            <h1 className="mt-4 text-3xl font-bold sm:text-4xl">Seite nicht gefunden</h1>
            <p className="mt-2 text-lg text-white/60">Page not found</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/" className="rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-ink transition hover:bg-accent-600">
                Zur Startseite
              </Link>
              <Link href="/en" className="rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white hover:text-ink">
                English home page
              </Link>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
