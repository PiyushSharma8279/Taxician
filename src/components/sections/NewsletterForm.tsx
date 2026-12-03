"use client";

import { useState } from "react";
import { Send, Check, Loader2 } from "lucide-react";
import { submitForm } from "@/lib/submitForm";
import { useContent } from "@/components/LangProvider";

export default function NewsletterForm() {
  const { lang, c } = useContent();
  const t = c.ui.newsletter;
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="w-full max-w-md">
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          if (state !== "idle") return;
          setState("loading");
          setError(null);
          const err = await submitForm("newsletter", lang, Object.fromEntries(new FormData(e.currentTarget)));
          if (err) {
            setError(err);
            setState("idle");
          } else setState("done");
        }}
        className="flex w-full items-center gap-2 rounded-full border border-white/15 bg-white/5 p-1.5 backdrop-blur"
      >
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder={t.placeholder}
          aria-label={t.label}
          disabled={state === "done"}
          className="min-w-0 flex-1 bg-transparent px-4 text-sm text-white placeholder:text-white/40 focus:outline-none"
        />
        <input type="text" name="company_site" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <button
          type="submit"
          disabled={state !== "idle"}
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-ink transition hover:bg-accent-600 disabled:opacity-80"
        >
          {state === "done" ? (
            <>
              {t.subscribed} <Check className="h-4 w-4" />
            </>
          ) : (
            <>
              {t.subscribe} {state === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            </>
          )}
        </button>
      </form>
      {error && (
        <p role="alert" className="mt-2 px-4 text-sm text-coral">
          {error}
        </p>
      )}
    </div>
  );
}
