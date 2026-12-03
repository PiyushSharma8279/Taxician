import Reveal from "./Reveal";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  text?: string;
  align?: "left" | "center";
  dark?: boolean;
};

export default function SectionHeading({ eyebrow, title, text, align = "center", dark = false }: Props) {
  const center = align === "center";
  return (
    <Reveal className={`${center ? "mx-auto text-center" : ""} max-w-2xl`}>
      <span
        className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] ${
          dark ? "border-white/15 bg-white/5 text-accent" : "border-brand/15 bg-brand-50 text-brand"
        }`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${dark ? "bg-accent" : "bg-brand"}`} />
        {eyebrow}
      </span>
      <h2 className={`mt-5 text-3xl font-bold leading-[1.15] sm:text-4xl lg:text-[2.85rem] ${dark ? "text-white" : "text-ink"}`}>
        {title}
      </h2>
      {text && <p className={`mt-5 text-base leading-relaxed sm:text-lg ${dark ? "text-white/65" : "text-muted"}`}>{text}</p>}
    </Reveal>
  );
}
