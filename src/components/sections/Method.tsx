import { Phone } from "lucide-react";

import {
  ParallaxImage,
  Reveal,
  RevealDraw,
  RevealGroup,
  RevealItem,
  RevealText,
  pressableGlow,
} from "@/components/ui/motion";
import { Scene3D } from "@/components/three/Scene3D";
import { methodSection, steps } from "@/content/method";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * "Impara ad amare il tuo corpo" — sezione scura con foto di sfondo attenuata,
 * 3 step numerati e CTA telefonica.
 */
export function Method() {
  return (
    <section
      id="metodo"
      aria-labelledby="metodo-title"
      className="dark section-y relative isolate scroll-mt-20 overflow-hidden bg-ink text-white"
    >
      <ParallaxImage src={methodSection.backgroundImage.src} className="opacity-20 grayscale" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-br from-ink via-ink/85 to-ink/60"
      />
      <div
        aria-hidden="true"
        className="absolute -top-32 -right-32 -z-10 size-96 rounded-full bg-boom/20 blur-3xl"
      />
      {/* Kettlebell 3D con dischi in orbita, a destra del titolo (dietro al contenuto). */}
      <Scene3D
        model="kettlebell"
        className="pointer-events-none absolute top-0 right-0 -z-10 hidden h-[36rem] w-1/2 lg:block xl:w-[46%]"
      />

      <div className="container-gb">
        <RevealGroup as="header" className="max-w-3xl">
          <RevealItem as="p" className="eyebrow">
            {methodSection.eyebrow}
          </RevealItem>
          <RevealText id="metodo-title" text={methodSection.title} className="text-display-lg mt-4" />
          {methodSection.description ? (
            <RevealItem as="p" className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {methodSection.description}
            </RevealItem>
          ) : null}
        </RevealGroup>

        {/* Gli step sono una sequenza: la linea di ognuno si disegna, poi il segno azzurro. */}
        <RevealGroup as="ol" stagger={0.16} className="mt-14 grid gap-10 md:mt-20 lg:grid-cols-3 lg:gap-12">
          {steps.map((step) => (
            <RevealItem as="li" key={step.number} className="relative pt-8">
              <RevealDraw className="absolute inset-x-0 top-0 h-px bg-white/15" />
              <RevealDraw
                delay={0.35}
                duration={0.5}
                className="absolute -top-px left-0 h-[3px] w-12 bg-boom"
              />
              <span
                aria-hidden="true"
                className="block font-display text-[clamp(4.5rem,10vw,7.5rem)] leading-none text-transparent [-webkit-text-stroke:1.5px_var(--color-boom)]"
              >
                {step.number}
              </span>
              <h3 className="text-display-md mt-4">{step.title}</h3>
              <p className="mt-3 max-w-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-14 md:mt-20">
          <a
            href={site.phoneHref}
            className={cn(
              "group inline-flex max-w-full items-center gap-4 rounded-full bg-boom py-3 pr-7 pl-3 text-ink hover:bg-boom-600 sm:gap-5 sm:pr-9",
              pressableGlow,
            )}
          >
            <span
              aria-hidden="true"
              className="flex size-12 shrink-0 items-center justify-center rounded-full bg-ink text-boom sm:size-14"
            >
              {/* Il telefono "squilla" quando il link risponde a hover o focus da tastiera. */}
              <Phone className="size-5 motion-safe:group-hover:animate-ring motion-safe:group-focus-visible:animate-ring sm:size-6" />
            </span>
            <span className="flex min-w-0 flex-col text-left">
              <span className="text-xs font-semibold tracking-[0.2em] uppercase">
                {methodSection.ctaCaption}
              </span>
              <span className="font-display text-2xl leading-tight tracking-wide whitespace-nowrap sm:text-4xl">
                {site.phone}
              </span>
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
