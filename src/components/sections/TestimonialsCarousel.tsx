"use client";

import { useCallback, useSyncExternalStore } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

import { RatingStars, ratingFormat } from "@/components/sections/rating-stars";
import { hoverLift, pressable } from "@/components/ui/motion/interactions";
import { cn } from "@/lib/utils";
import type { Testimonial } from "@/content/types";

type CarouselLabels = {
  prevSlide: string;
  nextSlide: string;
  goToSlide: string;
  ratingOutOf: string;
};

type TestimonialsCarouselProps = {
  testimonials: Testimonial[];
  labels: CarouselLabels;
  /** id dell'h2 di sezione: nome accessibile della regione carousel. */
  labelledBy: string;
};

const noopUnsubscribe = () => {};

/**
 * Carousel Embla delle recensioni: 1 card su mobile, 2 da md, align start, loop.
 * Nessun autoplay. Stato (slide attiva, numero di snap) letto da Embla tramite
 * useSyncExternalStore, senza setState negli effetti.
 */
export function TestimonialsCarousel({
  testimonials,
  labels,
  labelledBy,
}: TestimonialsCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", loop: true });

  const subscribe = useCallback(
    (onChange: () => void) => {
      if (!emblaApi) return noopUnsubscribe;
      emblaApi.on("select", onChange).on("reInit", onChange);
      return () => {
        emblaApi.off("select", onChange).off("reInit", onChange);
      };
    },
    [emblaApi],
  );

  const selectedIndex = useSyncExternalStore(
    subscribe,
    () => emblaApi?.selectedScrollSnap() ?? 0,
    () => 0,
  );
  const snapCount = useSyncExternalStore(
    subscribe,
    () => emblaApi?.scrollSnapList().length ?? testimonials.length,
    () => testimonials.length,
  );

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const controlClass = cn(
    "flex size-12 items-center justify-center rounded-full border border-white/20 text-white hover:border-boom hover:bg-boom hover:text-ink disabled:pointer-events-none disabled:opacity-40",
    pressable,
  );

  return (
    <div role="region" aria-roledescription="carousel" aria-labelledby={labelledBy}>
      {/* -my/py: spazio per il lift delle card all'hover, che altrimenti verrebbe tagliato. */}
      <div ref={emblaRef} className="-my-2 overflow-hidden py-2">
        <div className="-ml-4 flex touch-pan-y md:-ml-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} / ${testimonials.length}`}
              className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 md:pl-6"
            >
              <figure
                className={cn(
                  "flex h-full flex-col rounded-2xl border border-white/10 bg-ink-2 p-6 sm:p-8 hover:border-boom/40",
                  hoverLift,
                )}
              >
                <Quote aria-hidden="true" className="size-9 fill-boom text-boom" />
                <blockquote className="mt-5 flex-1 text-lg leading-relaxed text-white/90">
                  <p>{testimonial.quote}</p>
                </blockquote>
                <RatingStars
                  rating={testimonial.rating}
                  className="mt-6"
                  emptyClassName="text-white/25"
                />
                <span className="sr-only">
                  {`${ratingFormat.format(testimonial.rating)} ${labels.ratingOutOf}`}
                </span>
                <figcaption className="mt-6 flex items-center gap-4 border-t border-white/10 pt-6">
                  <Image
                    src={testimonial.avatar.src}
                    alt=""
                    width={48}
                    height={48}
                    sizes="48px"
                    className="size-12 shrink-0 rounded-full object-cover ring-2 ring-boom/60"
                  />
                  <span className="min-w-0">
                    <span className="block font-semibold text-white">{testimonial.name}</span>
                    <span className="block text-sm text-muted-foreground">{testimonial.role}</span>
                  </span>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center">
          {Array.from({ length: snapCount }, (_, index) => {
            const isActive = index === selectedIndex;
            return (
              <button
                key={index}
                type="button"
                aria-label={`${labels.goToSlide} ${index + 1}`}
                aria-current={isActive ? "true" : undefined}
                onClick={() => emblaApi?.scrollTo(index)}
                className="group/dot flex h-11 w-8 items-center justify-center"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "block h-2 rounded-full transition-[width,background-color] duration-300 ease-boom",
                    isActive ? "w-6 bg-boom" : "w-2 bg-white/30 group-hover/dot:bg-white/60",
                  )}
                />
              </button>
            );
          })}
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            aria-label={labels.prevSlide}
            onClick={scrollPrev}
            disabled={!emblaApi}
            className={controlClass}
          >
            <ChevronLeft aria-hidden="true" className="size-5" />
          </button>
          <button
            type="button"
            aria-label={labels.nextSlide}
            onClick={scrollNext}
            disabled={!emblaApi}
            className={controlClass}
          >
            <ChevronRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
