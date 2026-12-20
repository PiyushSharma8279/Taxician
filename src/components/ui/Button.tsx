import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Variant = "primary" | "accent" | "outline" | "outline-light" | "dark";

const styles: Record<Variant, string> = {
  primary: "bg-brand text-white hover:bg-brand-600 shadow-[0_10px_30px_-10px_rgba(108,71,255,0.7)]",
  accent: "bg-accent text-ink hover:bg-accent-600 shadow-[0_10px_30px_-10px_rgba(198,246,90,0.6)]",
  dark: "bg-ink text-white hover:bg-ink-3",
  outline: "border border-ink/15 text-ink hover:border-ink hover:bg-ink hover:text-white",
  "outline-light": "border border-white/25 text-white hover:bg-white hover:text-ink",
};

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
  icon = true,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  icon?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 ${styles[variant]} ${className}`}
    >
      {children}
      {icon && (
        <span className="grid h-6 w-6 place-items-center rounded-full bg-current/10 transition-transform duration-300 group-hover:rotate-45">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      )}
    </Link>
  );
}
