import type { HL } from "@/lib/content/types";

/** Renders a heading tuple [before, highlight, after?] with the highlight styled. */
export default function Hl({ t, className = "text-gradient" }: { t: HL; className?: string }) {
  const [a, b, c] = t;
  return (
    <>
      {a} <span className={className}>{b}</span>
      {c ? ` ${c}` : null}
    </>
  );
}
