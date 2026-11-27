import type { Metadata } from "next";
import { getContent } from "@/lib/server-lang";
import { pageMeta } from "@/lib/seo";
import LegalPage from "@/components/sections/LegalPage";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, c } = await getContent();
  return pageMeta(lang, "/terms", c.legal.terms.metaTitle, c.legal.terms.metaDescription);
}

export default function TermsPage() {
  return <LegalPage doc="terms" />;
}
