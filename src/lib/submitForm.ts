import type { Lang } from "@/lib/i18n";
import { content } from "@/lib/content";

export type FormKind = "contact" | "audit" | "newsletter";

export async function submitForm(kind: FormKind, lang: Lang, data: Record<string, unknown>): Promise<string | null> {
  const errors = content[lang].ui.errors;
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, lang, ...data }),
    });
    const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
    return res.ok && json.ok ? null : json.error ?? errors.generic;
  } catch {
    return errors.network;
  }
}
