import { Reveal, RevealGroup, RevealItem, RevealText } from "@/components/ui/motion";
import { programs, programsSection } from "@/content/programs";

import { ProgramsTabs, type ProgramTabItem } from "./ProgramsTabs";

const priceFormat = new Intl.NumberFormat("it-IT", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

export function Programs() {
  // Prezzi formattati lato server: al client arrivano solo stringhe serializzabili.
  const items: ProgramTabItem[] = programs.map((program) => ({
    id: program.id,
    name: program.name,
    tagline: program.tagline,
    description: program.description,
    image: program.image,
    features: program.features,
    price: priceFormat.format(program.price),
    originalPrice: priceFormat.format(program.originalPrice),
  }));

  return (
    <section
      id="corsi"
      aria-labelledby="corsi-title"
      className="section-y bg-chalk text-ink"
    >
      <div className="container-gb">
        <RevealGroup as="header" className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <div>
            <RevealItem as="p" className="eyebrow text-boom-ink">
              {programsSection.eyebrow}
            </RevealItem>
            <RevealText id="corsi-title" text={programsSection.title} className="text-display-lg mt-4" />
          </div>
          {programsSection.description ? (
            <RevealItem as="p" className="text-lg leading-relaxed text-muted-ink lg:pb-2">
              {programsSection.description}
            </RevealItem>
          ) : null}
        </RevealGroup>

        <div id="abbonamenti" className="mt-12 scroll-mt-24 md:mt-16">
          <Reveal amount={0.1} y={24}>
            <ProgramsTabs
              items={items}
              labels={{
                planLabel: programsSection.planLabel,
                perYear: programsSection.perYear,
                saveBadge: programsSection.saveBadge,
                includedLabel: programsSection.includedLabel,
                originalPriceLabel: programsSection.originalPriceLabel,
                cta: programsSection.cta,
              }}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
