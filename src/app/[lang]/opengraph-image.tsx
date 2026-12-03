import { ImageResponse } from "next/og";
import { lang as rootLang } from "next/root-params";

export const alt = "TECH Codence — SEO & Digital Marketing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const text = {
  de: {
    title: "Heben Sie Ihre Marke mit modernsten digitalen Strategien hervor.",
    services: "SEO · Social Media · PPC · Web- & App-Entwicklung",
    chips: ["10+ Jahre", "100+ Kunden", "4,8/5 Bewertung"],
  },
  en: {
    title: "Elevate your brand with cutting-edge digital strategies.",
    services: "SEO · Social Media · PPC · Web & App Development",
    chips: ["10+ years", "100+ clients", "4.8/5 rating"],
  },
};

export default async function OpengraphImage() {
  const t = (await rootLang()) === "en" ? text.en : text.de;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #0a1330 0%, #14255c 55%, #0b63e5 130%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ display: "flex", fontSize: 44, fontWeight: 800 }}>
            TECH Codence®
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 70, fontWeight: 800, lineHeight: 1.05, maxWidth: 1000 }}>{t.title}</div>
          <div style={{ marginTop: 28, fontSize: 30, color: "rgba(255,255,255,0.7)" }}>{t.services}</div>
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          {t.chips.map((chip) => (
            <div key={chip} style={{ padding: "12px 24px", borderRadius: 999, background: "#22d3ff", color: "#0a1330", fontSize: 24, fontWeight: 700 }}>
              {chip}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
