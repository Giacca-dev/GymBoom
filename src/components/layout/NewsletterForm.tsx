"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowRight, CircleCheck } from "lucide-react";

import { pressableGlow } from "@/components/ui/motion/interactions";
import type { NewsletterContent } from "@/content/types";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

type NewsletterFormProps = {
  content: NewsletterContent;
};

/**
 * Form newsletter dimostrativo: nessun invio reale. Al submit mostra una
 * conferma in una regione aria-live (sempre presente nel DOM).
 * NewsletterContent non prevede un messaggio di conferma dedicato: la conferma
 * riprende l'email inserita + la descrizione (vantaggi dell'iscrizione).
 */
export function NewsletterForm({ content }: NewsletterFormProps) {
  const inputId = useId();
  const noteId = useId();
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const email = new FormData(form).get("email");
    if (typeof email !== "string" || email.trim() === "") return;
    trackEvent("sign_up", { method: "newsletter", position: "footer" });
    setSubmittedEmail(email.trim());
    form.reset();
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={inputId} className="sr-only">
          {content.emailLabel}
        </label>
        <input
          id={inputId}
          name="email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder={content.placeholder}
          aria-describedby={noteId}
          className="h-14 w-full min-w-0 rounded-full border border-white/15 bg-white/5 px-6 text-base text-white transition-[border-color,background-color] duration-300 ease-boom placeholder:text-muted-dark hover:border-white/30 focus-visible:border-boom focus-visible:bg-white/10 sm:flex-1"
        />
        <button
          type="submit"
          className={cn(
            "group inline-flex h-14 shrink-0 items-center justify-center gap-2 rounded-full bg-boom px-7 text-sm font-semibold text-ink hover:bg-boom-600",
            pressableGlow,
          )}
        >
          {content.buttonLabel}
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform duration-300 ease-boom motion-safe:group-hover:translate-x-1"
          />
        </button>
      </form>

      <p id={noteId} className="mt-3 text-xs leading-relaxed text-muted-dark">
        {content.privacyNote}
      </p>

      <div aria-live="polite" role="status">
        {submittedEmail ? (
          <p
            key={submittedEmail}
            className="mt-4 flex items-start gap-3 rounded-2xl border border-boom/40 bg-boom/10 p-4 text-sm leading-relaxed text-white motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 duration-500 ease-boom"
          >
            <CircleCheck
              aria-hidden="true"
              className="mt-0.5 size-5 shrink-0 text-boom motion-safe:animate-in motion-safe:zoom-in-50 motion-safe:fade-in duration-500 ease-boom delay-150 fill-mode-both"
            />
            <span>
              <strong className="font-semibold break-all">{submittedEmail}</strong>
              {" "}
              {content.successMessage}
            </span>
          </p>
        ) : null}
      </div>
    </div>
  );
}
