import { NextResponse } from "next/server";

type Kind = "contact" | "audit" | "newsletter";

const LABELS: Record<Kind, string> = {
  contact: "New project enquiry",
  audit: "New free SEO audit request",
  newsletter: "New newsletter subscriber",
};

const MSG = {
  en: {
    invalid: "Invalid request.",
    unknown: "Unknown form.",
    email: "Please enter a valid email address.",
    name: "Please tell us your name.",
    website: "Please enter your website.",
    send: "We couldn't send your message. Please try again or call us.",
  },
  de: {
    invalid: "Ungültige Anfrage.",
    unknown: "Unbekanntes Formular.",
    email: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
    name: "Bitte geben Sie Ihren Namen ein.",
    website: "Bitte geben Sie Ihre Website ein.",
    send: "Ihre Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder rufen Sie uns an.",
  },
};

const isEmail = (v: unknown): v is string => typeof v === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) && v.length < 200;
const clean = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const escape = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: MSG.de.invalid }, { status: 400 });
  }
  const m = body.lang === "en" ? MSG.en : MSG.de;

  // Honeypot: real visitors never fill this hidden field.
  if (clean(body.company_site)) return NextResponse.json({ ok: true });

  const kind = body.kind as Kind;
  if (!(kind in LABELS)) return NextResponse.json({ ok: false, error: m.unknown }, { status: 400 });
  if (!isEmail(body.email)) return NextResponse.json({ ok: false, error: m.email }, { status: 400 });

  const fields: [string, string][] = [
    ["Name", clean(body.name, 120)],
    ["Email", body.email],
    ["Phone", clean(body.phone, 40)],
    ["Website", clean(body.website, 200)],
    ["Services", Array.isArray(body.services) ? body.services.map((s) => clean(s, 60)).join(", ") : ""],
    ["Budget", clean(body.budget, 40)],
    ["Message", clean(body.message)],
    ["Language", body.lang === "en" ? "English" : "Deutsch"],
  ].filter((f): f is [string, string] => Boolean(f[1]));

  if (kind === "contact" && !clean(body.name)) {
    return NextResponse.json({ ok: false, error: m.name }, { status: 400 });
  }
  if (kind === "audit" && !clean(body.website)) {
    return NextResponse.json({ ok: false, error: m.website }, { status: 400 });
  }

  const subject = `${LABELS[kind]} — ${clean(body.name, 120) || body.email}`;
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !to) {
    // No email service configured yet: log the submission so nothing is lost in development.
    console.info(`[form:${kind}]`, Object.fromEntries(fields));
    return NextResponse.json({ ok: true });
  }

  const html = `<h2>${escape(LABELS[kind])}</h2><table cellpadding="6">${fields
    .map(([k, v]) => `<tr><td><strong>${escape(k)}</strong></td><td>${escape(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("")}</table>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? "TECH Codence Website <onboarding@resend.dev>",
      to: to.split(",").map((s) => s.trim()),
      reply_to: body.email,
      subject,
      html,
    }),
  });

  if (!res.ok) {
    console.error("[form] email send failed", res.status, await res.text());
    return NextResponse.json({ ok: false, error: m.send }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
