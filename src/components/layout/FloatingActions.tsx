"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { site } from "@/lib/data";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { useContent } from "@/components/LangProvider";

export default function FloatingActions() {
  const { c: t } = useContent();
  const [show, setShow] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? window.scrollY / h : 0);
      setShow(window.scrollY > 500);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const c = 2 * Math.PI * 22;

  return (
    <div className="fixed bottom-6 right-5 z-40 flex flex-col items-center gap-3">
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label={t.ui.floating.backToTop}
        className={`relative grid h-12 w-12 place-items-center rounded-full bg-white shadow-lg transition-all duration-300 ${
          show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <svg className="absolute inset-0 -rotate-90" viewBox="0 0 48 48">
          <circle cx="24" cy="24" r="22" fill="none" stroke="#e7e5f3" strokeWidth="2.5" />
          <circle
            cx="24"
            cy="24"
            r="22"
            fill="none"
            stroke="#6c47ff"
            strokeWidth="2.5"
            strokeDasharray={c}
            strokeDashoffset={c * (1 - progress)}
            strokeLinecap="round"
          />
        </svg>
        <ArrowUp className="h-4 w-4 text-ink" />
      </button>
      <a
        href={`https://wa.me/${site.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.ui.floating.whatsapp}
        className="relative grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,0.7)] transition hover:scale-105"
      >
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-[#25d366]" />
        <WhatsAppIcon className="relative h-7 w-7" />
      </a>
    </div>
  );
}
