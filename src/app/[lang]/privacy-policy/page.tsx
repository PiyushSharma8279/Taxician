import type { Metadata } from "next";
import { getContent } from "@/lib/server-lang";
import { pageMeta } from "@/lib/seo";
import LegalPage from "@/components/sections/LegalPage";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, c } = await getContent();
  return pageMeta(lang, "/privacy-policy", c.legal.privacy.metaTitle, c.legal.privacy.metaDescription);
}

export default function PrivacyPage() {
  return <LegalPage doc="privacy" />;
}
