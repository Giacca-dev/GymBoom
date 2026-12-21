import { ArrowRight } from "lucide-react";

import { TrackedLink } from "@/components/analytics/TrackedLink";
import { RevealGroup, RevealItem, RevealText, pressable } from "@/components/ui/motion";
import { faqs, faqSection } from "@/content/faq";
import { cn } from "@/lib/utils";

import { FaqAccordion } from "./FaqAccordion";

/**
 * FAQ — sezione chiara, split su lg: intro + CTA a sinistra, accordion a destra.
 * L'accordion vive in FaqAccordion (Client Component) che traccia le aperture;
 * qui resta tutto Server Component.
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
            <TrackedLink
              event="select_content"
              params={{ content_type: "cta", item_id: faqSection.cta.label, position: "faq" }}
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
            </TrackedLink>
          </RevealItem>
        </RevealGroup>

        <RevealGroup delay={0.1} className="lg:col-span-7">
          <FaqAccordion faqs={faqs} />
        </RevealGroup>
      </div>
    </section>
  );
}
