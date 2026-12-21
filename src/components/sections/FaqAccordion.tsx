"use client";

import type { MouseEvent } from "react";
import { Plus } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { RevealItem } from "@/components/ui/motion";
import type { Faq } from "@/content/types";
import { trackSelectContent } from "@/lib/analytics";

type FaqAccordionProps = {
  faqs: Faq[];
};

/**
 * Accordion FAQ con tracking: ogni APERTURA di una domanda spinge
 * `select_content` (content_type="faq", item_id=domanda) nel dataLayer.
 *
 * È un Client Component perché Faq.tsx è Server Component e non può passare
 * handler: qui vive il JSX dell'accordion (identico a prima) più l'onClick.
 * Single-open (default Base UI), collassabile, prima voce aperta di default.
 */
export function FaqAccordion({ faqs }: FaqAccordionProps) {
  function handleTriggerClick(event: MouseEvent<HTMLButtonElement>, question: string) {
    // aria-expanded riflette lo stato PRE-click: "false" → la domanda si sta aprendo.
    if (event.currentTarget.getAttribute("aria-expanded") === "false") {
      trackSelectContent("faq", question);
    }
  }

  return (
    <Accordion defaultValue={[0]} className="gap-4">
      {faqs.map((faq, index) => (
        <RevealItem key={faq.question}>
          <AccordionItem
            value={index}
            className="rounded-2xl border border-chalk-2 bg-white shadow-card transition-[border-color,box-shadow] duration-300 ease-boom hover:shadow-lift data-open:border-boom/50"
          >
            <AccordionTrigger
              onClick={(event) => handleTriggerClick(event, faq.question)}
              className="items-center gap-4 rounded-2xl px-5 py-5 text-lg font-semibold leading-snug hover:no-underline sm:px-7 sm:py-6 sm:text-xl **:data-[slot=accordion-trigger-icon]:hidden!"
            >
              <span className="min-w-0 flex-1">{faq.question}</span>
              <span
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-chalk text-ink transition-[background-color,rotate,scale] duration-300 ease-boom motion-safe:group-hover/accordion-trigger:scale-105 group-aria-expanded/accordion-trigger:rotate-45 group-aria-expanded/accordion-trigger:bg-boom motion-reduce:transition-none"
              >
                <Plus className="size-5" />
              </span>
            </AccordionTrigger>
            <AccordionContent className="px-5 pb-6 text-base leading-relaxed text-muted-ink sm:px-7 sm:pb-7">
              {/* La risposta scende in posizione mentre il pannello si apre. */}
              <p className="max-w-prose motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-2 duration-500 ease-boom fill-mode-both">
                {faq.answer}
              </p>
            </AccordionContent>
          </AccordionItem>
        </RevealItem>
      ))}
    </Accordion>
  );
}
