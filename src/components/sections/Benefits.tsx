import { ArrowRight } from "lucide-react";

import { RevealGroup, RevealItem, RevealText, Tilt, hoverLift } from "@/components/ui/motion";
import { benefits, benefitsSection } from "@/content/benefits";
import { cn } from "@/lib/utils";

import { benefitIcons } from "./benefit-icons";

export function Benefits() {
  return (
    <section
      id="benefit"
      data-nav="#chi-siamo"
      aria-labelledby="benefit-title"
      className="section-y bg-chalk text-ink"
    >
      <div className="container-gb">
        <RevealGroup as="header" className="mx-auto max-w-2xl text-center">
          <RevealItem as="p" className="eyebrow text-boom-ink">
            {benefitsSection.eyebrow}
          </RevealItem>
          <RevealText id="benefit-title" text={benefitsSection.title} className="text-display-lg mt-4" />
          {benefitsSection.description ? (
            <RevealItem as="p" className="mt-5 text-lg leading-relaxed text-muted-ink">
              {benefitsSection.description}
            </RevealItem>
          ) : null}
        </RevealGroup>

        <RevealGroup as="ul" stagger={0.1} className="mt-12 grid gap-6 md:mt-16 lg:grid-cols-3 lg:gap-8">
          {benefits.map((benefit) => {
            const Icon = benefitIcons[benefit.icon];
            return (
              <RevealItem as="li" key={benefit.title} y={28} className="flex">
                {/* La card si inclina verso il puntatore; icona e titolo sporgono in profondità. */}
                <Tilt
                  max={8}
                  glare="sky"
                  className={cn(
                    "group flex flex-1 flex-col rounded-2xl border border-chalk-2 bg-white p-7 sm:p-8",
                    hoverLift,
                    "hover:border-boom",
                  )}
                >
                  {/* L'icona si inclina come la scintilla del logo quando la card risponde all'hover. */}
                  <span
                    aria-hidden="true"
                    className="grid size-14 place-items-center rounded-xl bg-boom text-ink shadow-glow transition-[rotate,scale] duration-300 ease-boom [transform:translateZ(48px)] motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-105"
                  >
                    <Icon className="size-7" strokeWidth={2} />
                  </span>
                  <h3 className="text-display-md mt-6 [transform:translateZ(28px)]">{benefit.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-muted-ink">
                    {benefit.description}
                  </p>
                  <a
                    href={benefit.link.href}
                    className="mt-6 inline-flex w-fit items-center gap-2 rounded-sm text-sm font-semibold tracking-wide text-ink uppercase underline-offset-4 [transform:translateZ(16px)] hover:text-boom-ink hover:underline"
                  >
                    {benefit.link.label}
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 transition-transform duration-300 ease-boom motion-safe:group-hover:translate-x-1"
                    />
                  </a>
                </Tilt>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
