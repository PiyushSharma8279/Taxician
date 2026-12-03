import { Check } from "lucide-react";
import type { Plan } from "@/lib/content/service-extra";
import Button from "@/components/ui/Button";

export default function Plans({ plans, href, cta }: { plans: Plan[]; href: string; cta: string }) {
  return (
    <div className={`mx-auto grid gap-6 md:grid-cols-2 ${plans.length > 2 ? "lg:grid-cols-3" : "max-w-4xl"}`}>
      {plans.map((p) => (
        <div
          key={p.name}
          className={`flex flex-col rounded-[28px] border p-8 ${p.popular ? "border-ink bg-ink text-white" : "border-line bg-white"}`}
        >
          <h3 className="text-xl font-bold">{p.name}</h3>
          <p className="mt-5">
            <span className="font-display text-4xl font-extrabold">{p.price}</span>{" "}
            <span className="text-sm opacity-60">{p.unit}</span>
          </p>
          <ul className="mb-8 mt-6 flex-1 space-y-3 text-[15px]">
            {p.features.map((f) => (
              <li key={f} className="flex gap-3">
                <Check className={`mt-1 h-4 w-4 shrink-0 ${p.popular ? "text-accent" : "text-brand"}`} strokeWidth={3} />
                {f}
              </li>
            ))}
          </ul>
          <Button href={href} variant={p.popular ? "accent" : "outline"}>
            {cta}
          </Button>
        </div>
      ))}
    </div>
  );
}
