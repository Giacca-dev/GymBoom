import { ArrowRight, Plus } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { RevealGroup, RevealItem, RevealText, pressable } from "@/components/ui/motion";
import { faqs, faqSection } from "@/content/faq";
import { cn } from "@/lib/utils";

/**
 * FAQ — sezione chiara, split su lg: intro + CTA a sinistra, accordion a destra.
 * Le parti Base UI dell'accordion sono già client: qui resta tutto Server Component.
 * Single-open (default Base UI), collassabile, prima voce aperta di default.
 */
export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="section-y scroll-mt-20 bg-chalk text-ink"
    >
      <div className="container-gb grid gap-12 lg:grid-cols-12 lg:gap-16">
        <RevealGroup className="lg:col-span-5">
          <RevealItem as="p" className="eyebrow text-boom-ink">
            {faqSection.eyebrow}
          </RevealItem>
          <RevealText id="faq-title" text={faqSection.title} className="text-display-lg mt-4" />
          {faqSection.description ? (
            <RevealItem as="p" className="mt-6 max-w-md text-lg leading-relaxed text-muted-ink">
              {faqSection.description}
            </RevealItem>
          ) : null}
          <RevealItem className="mt-8">
            <a
              href={faqSection.cta.href}
              className={cn(
                "group inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-7 py-3 text-sm font-semibold text-white hover:bg-ink-3 hover:shadow-card",
                pressable,
              )}
            >
              {faqSection.cta.label}
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 ease-boom motion-safe:group-hover:translate-x-1"
              />
            </a>
          </RevealItem>
        </RevealGroup>

        <RevealGroup delay={0.1} className="lg:col-span-7">
          <Accordion defaultValue={[0]} className="gap-4">
            {faqs.map((faq, index) => (
              <RevealItem key={faq.question}>
                <AccordionItem
                  value={index}
                  className="rounded-2xl border border-chalk-2 bg-white shadow-card transition-[border-color,box-shadow] duration-300 ease-boom hover:shadow-lift data-open:border-boom/50"
                >
                  <AccordionTrigger className="items-center gap-4 rounded-2xl px-5 py-5 text-lg font-semibold leading-snug hover:no-underline sm:px-7 sm:py-6 sm:text-xl **:data-[slot=accordion-trigger-icon]:hidden!">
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
        </RevealGroup>
      </div>
    </section>
  );
}
