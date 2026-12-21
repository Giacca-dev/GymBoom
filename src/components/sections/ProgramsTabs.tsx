"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";

import type { Program, ProgramsContent } from "@/content/types";
import { Badge } from "@/components/ui/badge";
import { hoverLift, pressableGlow } from "@/components/ui/motion/interactions";
import { Tilt } from "@/components/ui/motion/tilt";
import { Tabs, TabsContent, TabsIndicator, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { trackSelectContent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export type ProgramTabItem = Omit<Program, "price" | "originalPrice"> & {
  /** Prezzo già formattato (it-IT, EUR). */
  price: string;
  /** Prezzo pieno già formattato (it-IT, EUR). */
  originalPrice: string;
};

export type ProgramTabLabels = Pick<
  ProgramsContent,
  "planLabel" | "perYear" | "saveBadge" | "includedLabel" | "originalPriceLabel" | "cta"
>;

type ProgramsTabsProps = {
  items: ProgramTabItem[];
  labels: ProgramTabLabels;
};

export function ProgramsTabs({ items, labels }: ProgramsTabsProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const first = items[0];
  if (!first) return null;

  /** Su mobile la lista scorre: porta al centro la tab scelta, così si vedono anche le vicine. */
  function handleValueChange(value: unknown) {
    const selected = items.find((item) => item.id === String(value));
    trackSelectContent("program_tab", selected?.name ?? String(value));

    const scroller = scrollerRef.current;
    if (!scroller || scroller.scrollWidth <= scroller.clientWidth) return;
    const tab = scroller.querySelector<HTMLElement>(`[data-tab-value="${CSS.escape(String(value))}"]`);
    if (!tab) return;
    const box = scroller.getBoundingClientRect();
    const rect = tab.getBoundingClientRect();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    scroller.scrollTo({
      left: scroller.scrollLeft + rect.left - box.left - (box.width - rect.width) / 2,
      behavior: reduce ? "auto" : "smooth",
    });
  }

  return (
    <Tabs defaultValue={first.id} onValueChange={handleValueChange} className="flex-col gap-8 md:gap-10">
      {/* Lista scrollabile su mobile: i margini negativi compensano il padding del container. */}
      <div
        ref={scrollerRef}
        className="-mx-5 overflow-x-auto px-5 pb-2 [scrollbar-width:thin] sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0"
      >
        <TabsList className="relative isolate w-max gap-1 rounded-full border border-chalk-2 bg-white p-1.5 group-data-horizontal/tabs:h-auto">
          {items.map((item) => (
            <TabsTrigger
              key={item.id}
              value={item.id}
              data-tab-value={item.id}
              className="h-11 flex-none rounded-full px-5 text-sm font-semibold tracking-wider text-muted-ink uppercase transition-colors duration-300 ease-boom hover:text-ink data-active:bg-transparent data-active:text-ink group-data-[variant=default]/tabs-list:data-active:shadow-none sm:px-6"
            >
              {item.name}
            </TabsTrigger>
          ))}
          {/* Pillola azzurra che scivola sotto la tab attiva (posizionata prima dell'idratazione). */}
          <TabsIndicator
            renderBeforeHydration
            className="top-(--active-tab-top) left-0 -z-10 h-(--active-tab-height) w-(--active-tab-width) translate-x-(--active-tab-left) rounded-full bg-boom transition-[translate,width] duration-500 ease-boom motion-reduce:transition-none"
          />
        </TabsList>
      </div>

      {/*
        I pannelli condividono la stessa cella della griglia: durante il cambio quello
        uscente (150ms) e quello entrante (500ms, dopo 100ms) si sovrappongono invece
        di impilarsi, quindi la pagina non salta. Entrano dal lato della tab scelta.
      */}
      <div className="grid">
        {items.map((item) => (
          <TabsContent
            key={item.id}
            value={item.id}
            keepMounted
            className="group/panel col-start-1 row-start-1 grid gap-6 text-base transition-[opacity,translate] delay-100 duration-500 ease-boom data-ending-style:delay-0 data-ending-style:duration-150 data-ending-style:ease-exit data-starting-style:opacity-0 data-ending-style:opacity-0 data-[activation-direction=left]:data-starting-style:-translate-x-8 data-[activation-direction=right]:data-starting-style:translate-x-8 data-[activation-direction=left]:data-ending-style:translate-x-8 data-[activation-direction=right]:data-ending-style:-translate-x-8 motion-reduce:transition-none motion-reduce:translate-x-0! data-hidden:hidden lg:grid-cols-2 lg:items-center lg:gap-10"
          >
            <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-chalk-2">
              <Image
                src={item.image.src}
                alt={item.image.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-[scale] duration-700 ease-boom group-data-starting-style/panel:scale-110 motion-reduce:transition-none"
              />
            </div>

            {/* Card del piano: si inclina in prospettiva; prezzo e CTA sporgono in profondità. */}
            <Tilt
              max={4}
              glare="sky"
              className={cn(
                "flex flex-col rounded-2xl border border-chalk-2 bg-white p-6 shadow-card sm:p-8 lg:p-10",
                hoverLift,
              )}
            >
              <h3 className="text-display-md">{item.name}</h3>
              <p className="mt-2 font-semibold text-boom-ink">{item.tagline}</p>
              <p className="mt-4 leading-relaxed text-muted-ink">{item.description}</p>

              <p className="mt-6 text-sm font-semibold tracking-wider uppercase">
                {labels.includedLabel}
              </p>
              <ul className="mt-3 grid gap-3">
                {item.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-boom text-ink"
                    >
                      <Check className="size-3.5" strokeWidth={3} />
                    </span>
                    <span className="leading-snug">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-chalk-2 pt-6 [transform:translateZ(24px)]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs font-semibold tracking-[0.2em] text-muted-ink uppercase">
                    {labels.planLabel}
                  </p>
                  <Badge className="h-auto px-3 py-1 text-xs font-bold tracking-wide uppercase">
                    {labels.saveBadge}
                  </Badge>
                </div>
                <p className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="flex items-baseline gap-1">
                    <span className="text-display-lg">{item.price}</span>
                    <span className="font-semibold text-muted-ink">{labels.perYear}</span>
                  </span>
                  <span className="text-muted-ink">
                    <span className="sr-only">{labels.originalPriceLabel} </span>
                    <s>{item.originalPrice}</s>
                  </span>
                </p>
              </div>

              <a
                href={labels.cta.href}
                onClick={() =>
                  trackSelectContent("cta", labels.cta.label, {
                    position: "programs",
                    program: item.name,
                  })
                }
                className={cn(
                  "group/cta mt-8 inline-flex [transform:translateZ(36px)] h-12 w-full items-center justify-center gap-2 rounded-full bg-boom px-7 text-sm font-bold tracking-wider text-ink uppercase hover:bg-boom-600 sm:w-fit",
                  pressableGlow,
                )}
              >
                {labels.cta.label}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 ease-boom motion-safe:group-hover/cta:translate-x-1"
                />
              </a>
            </Tilt>
          </TabsContent>
        ))}
      </div>
    </Tabs>
  );
}
