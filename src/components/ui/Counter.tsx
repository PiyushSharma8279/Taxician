"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import { intlLocale } from "@/lib/i18n";
import { useLang } from "@/components/LangProvider";

export default function Counter({ to, suffix = "", prefix = "", duration = 2 }: { to: number; suffix?: string; prefix?: string; duration?: number }) {
  const locale = intlLocale[useLang()];
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const node = ref.current;
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(v) {
        node.textContent = `${prefix}${Math.round(v).toLocaleString(locale)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, to, suffix, prefix, duration, locale]);

  return (
    <span ref={ref}>
      {prefix}0{suffix}
    </span>
  );
}
