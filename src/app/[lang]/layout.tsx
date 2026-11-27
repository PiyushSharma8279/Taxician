import type { Metadata } from "next";
import "../globals.css";
import { site } from "@/lib/data";
import { locales } from "@/lib/i18n";
import { fontVars } from "@/lib/fonts";
import { pageMeta } from "@/lib/seo";
import { getLang } from "@/lib/server-lang";
import { content } from "@/lib/content";
import LangProvider from "@/components/LangProvider";
import TopBar from "@/components/layout/TopBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingActions from "@/components/layout/FloatingActions";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const c = content[lang];
  return {
    metadataBase: new URL(site.url),
    openGraph: { type: "website", siteName: site.name },
    twitter: { card: "summary_large_image" },
    title: { default: c.site.metaTitle, template: `%s | ${site.name}` },
    ...pageMeta(lang, "/", undefined, c.site.metaDescription),
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const lang = await getLang();
  return (
    <html lang={lang} className={`${fontVars} antialiased`}>
      <body className="flex min-h-screen flex-col">
        <LangProvider lang={lang}>
          <TopBar />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingActions />
        </LangProvider>
      </body>
    </html>
  );
}
