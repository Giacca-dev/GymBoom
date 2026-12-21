"use client";

import {
  Fragment,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Fade from "embla-carousel-fade";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  usePageInView,
  useReducedMotion,
  type AnimationPlaybackControls,
  type Variants,
} from "motion/react";
import { ArrowLeftIcon, ArrowRightIcon, PauseIcon, PlayIcon } from "lucide-react";
import type { HeroSlide, UiLabels } from "@/content/types";
import { pressable, pressableGlow } from "@/components/ui/motion/interactions";
import { EXIT_EASE, MOTION_EASE } from "@/components/ui/motion/tokens";
import { Scene3D } from "@/components/three/Scene3D";
import { trackSelectContent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/** Secondi di permanenza di ogni slide in autoplay. */
const AUTOPLAY_SECONDS = 6;
const HEADING_ID = "hero-heading";

/* Coreografia d'ingresso della slide attiva (ms). */
const EYEBROW_DELAY = 100;
const TITLE_DELAY = 160;
const WORD_STAGGER = 70;
const TEXT_DELAY = 440;
const CTA_DELAY = 580;
const CONTROLS_DELAY = 750;

const pad = (n: number) => String(n).padStart(2, "0");

const noopSubscribe = () => () => {};
/** false durante SSR e idratazione, true dopo: evita mismatch per UI che dipende da media query. */
const useHydrated = () => useSyncExternalStore(noopSubscribe, () => true, () => false);

/** Verso del passaggio di slide (1 avanti, -1 indietro), loop compreso. */
function stepDirection(from: number, to: number, count: number) {
  if (to === (from + 1) % count) return 1;
  if (to === (from - 1 + count) % count) return -1;
  return to > from ? 1 : -1;
}

const controlClass = cn(
  "grid size-11 place-items-center rounded-full border border-white/30 text-white hover:border-boom hover:bg-boom hover:text-ink lg:size-12",
  pressable,
);

/**
 * Ingresso di testo e CTA (tw-animate-css): dissolvenza + salita di 16px, 0.7s ease-boom.
 * Solo con motion-safe: con reduced-motion il contenuto è subito al suo posto.
 */
const enter =
  "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 duration-700 ease-boom fill-mode-both";

/** Icona pausa/play: dissolvenza incrociata con scala e blur invece di uno scambio secco. */
const iconSwap = "size-4 transition-[opacity,scale,filter] duration-200 ease-boom";

/** Numero della slide che "rotola" nel verso della navigazione. */
const roll: Variants = {
  enter: (direction: number) => ({ y: direction > 0 ? "100%" : "-100%", opacity: 0 }),
  center: { y: "0%", opacity: 1, transition: { duration: 0.45, ease: MOTION_EASE } },
  exit: (direction: number) => ({
    y: direction > 0 ? "-100%" : "100%",
    opacity: 0,
    transition: { duration: 0.25, ease: EXIT_EASE },
  }),
};

type HeroWordsProps = {
  text: string;
  active: boolean;
  /** Indice della prima parola nella sequenza del titolo (per il ritardo). */
  offset: number;
};

/** Parole del titolo, ognuna nella propria maschera: salgono in sequenza quando la slide è attiva. */
function HeroWords({ text, active, offset }: HeroWordsProps) {
  return text
    .split(/\s+/)
    .filter(Boolean)
    .map((word, index) => (
      <Fragment key={index}>
        {index > 0 ? " " : null}
        <span className="reveal-mask">
          <span
            className={cn("inline-block", active && "motion-safe:animate-rise")}
            style={
              active ? { animationDelay: `${TITLE_DELAY + (offset + index) * WORD_STAGGER}ms` } : undefined
            }
          >
            {word}
          </span>
        </span>
      </Fragment>
    ));
}

type HeroSliderProps = {
  slides: HeroSlide[];
  labels: Pick<
    UiLabels,
    "prevSlide" | "nextSlide" | "goToSlide" | "slideOf" | "pauseSlider" | "playSlider"
  >;
};

export function HeroSlider({ slides, labels }: HeroSliderProps) {
  const count = slides.length;
  const reduceMotion = useReducedMotion();
  const hydrated = useHydrated();
  // Autoplay solo quando sappiamo che l'utente NON preferisce il movimento ridotto.
  const autoplay = hydrated && reduceMotion === false && count > 1;

  const plugins = useMemo(() => [Fade()], []);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 30 }, plugins);

  const [slide, setSlide] = useState({ index: 0, direction: 1 });
  const selected = slide.index;

  /*
   * Autoplay con un solo timer cancellabile: `progress` va da 0 a 1 in 6 s e guida
   * la barra della slide attiva. Si ferma (e riprende dal punto in cui era) con
   * pausa esplicita (WCAG 2.2.2), mouse sul testo o sui controlli, focus da
   * tastiera, trascinamento, hero fuori schermo o scheda nascosta.
   */
  const progress = useMotionValue(0);
  const timer = useRef<AnimationPlaybackControls | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { amount: 0.35 });
  const pageVisible = usePageInView();
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const [dragging, setDragging] = useState(false);
  const playing =
    autoplay && !userPaused && !hovered && !keyboardFocus && !dragging && inView && pageVisible;

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => {
      const next = emblaApi.selectedScrollSnap();
      // Il timer della slide precedente va fermato prima di azzerare la barra.
      timer.current?.stop();
      progress.set(0);
      setSlide((prev) =>
        prev.index === next ? prev : { index: next, direction: stepDirection(prev.index, next, count) },
      );
    };
    const onPointerDown = () => setDragging(true);
    const onPointerUp = () => setDragging(false);
    emblaApi
      .on("select", onSelect)
      .on("reInit", onSelect)
      .on("pointerDown", onPointerDown)
      .on("pointerUp", onPointerUp);
    return () => {
      emblaApi
        .off("select", onSelect)
        .off("reInit", onSelect)
        .off("pointerDown", onPointerDown)
        .off("pointerUp", onPointerUp);
    };
  }, [emblaApi, progress, count]);

  useEffect(() => {
    if (!emblaApi || !playing) return;
    const controls = animate(progress, 1, {
      duration: (1 - progress.get()) * AUTOPLAY_SECONDS,
      ease: "linear",
      onComplete: () => emblaApi.scrollNext(),
    });
    timer.current = controls;
    return () => {
      controls.stop();
      if (timer.current === controls) timer.current = null;
    };
  }, [emblaApi, playing, selected, progress]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi?.scrollTo(index), [emblaApi]);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollNext();
    }
  }

  // Pausa al passaggio del mouse solo su testo e controlli: l'hero occupa tutto lo schermo.
  function handlePointerEnter(event: PointerEvent) {
    if (event.pointerType === "mouse") setHovered(true);
  }
  function handlePointerLeave(event: PointerEvent) {
    if (event.pointerType === "mouse") setHovered(false);
  }

  // Pausa con il focus da tastiera (non con il focus lasciato da un click).
  function handleFocus(event: FocusEvent<HTMLDivElement>) {
    if (event.target instanceof HTMLElement && event.target.matches(":focus-visible")) {
      setKeyboardFocus(true);
    }
  }
  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setKeyboardFocus(false);
  }

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-labelledby={HEADING_ID}
      onKeyDown={handleKeyDown}
      onFocus={handleFocus}
      onBlur={handleBlur}
      className="relative"
    >
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex touch-pan-y">
          {slides.map((item, index) => {
            const active = index === selected;
            const Title = active ? "h1" : "p";
            const isFirst = index === 0;
            const titleWords = item.title.split(/\s+/).filter(Boolean).length;

            return (
              <div
                key={item.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} ${labels.slideOf} ${count}`}
                inert={!active}
                className="relative isolate flex min-h-[100svh] min-w-0 flex-[0_0_100%] items-end overflow-hidden"
              >
                {/*
                 * Ken-burns come transizione CSS (interrompibile): la slide attiva va da
                 * 1.08 a 1 in 8 s; quella che esce torna piano verso 1.08 mentre sfuma,
                 * quindi niente scatti. Al primo caricamento parte da @starting-style.
                 */}
                <div
                  className={cn(
                    "absolute inset-0 -z-10 transition-[scale] duration-[8000ms] ease-drift motion-reduce:transition-none",
                    active ? "scale-100 motion-safe:starting:scale-[1.08]" : "motion-safe:scale-[1.08]",
                  )}
                >
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    sizes="100vw"
                    className="object-cover"
                    {...(isFirst
                      ? ({ preload: true, fetchPriority: "high", loading: "eager" } as const)
                      : ({ loading: "lazy" } as const))}
                  />
                </div>

                {/* Overlay: da sinistra (90% → 20%), dal basso per la leggibilità su mobile, dall'alto per l'header */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-linear-to-r from-ink/90 via-ink/60 to-ink/20"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 -z-10 h-3/4 bg-linear-to-t from-ink via-ink/60 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 -z-10 h-40 bg-linear-to-b from-ink/70 to-transparent"
                />

                <div className="container-gb pt-28 pb-28 sm:pb-32 lg:pb-36">
                  <div
                    className="mx-auto max-w-3xl text-center sm:mx-0 sm:text-left"
                    onPointerEnter={handlePointerEnter}
                    onPointerLeave={handlePointerLeave}
                  >
                    <p className={cn("eyebrow", active && "before:origin-left motion-safe:before:animate-draw")}>
                      <span
                        className={cn(active && enter)}
                        style={active ? { animationDelay: `${EYEBROW_DELAY}ms` } : undefined}
                      >
                        {item.eyebrow}
                      </span>
                    </p>

                    <Title
                      id={active ? HEADING_ID : undefined}
                      className="mt-5 text-display-xl wrap-break-word text-white"
                    >
                      <span className="block">
                        <HeroWords text={item.title} active={active} offset={0} />
                      </span>{" "}
                      <span className="block text-boom">
                        <HeroWords text={item.highlight} active={active} offset={titleWords} />
                      </span>
                    </Title>

                    <p
                      className={cn(
                        "mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/85 sm:mx-0 md:text-xl",
                        active && enter,
                      )}
                      style={active ? { animationDelay: `${TEXT_DELAY}ms` } : undefined}
                    >
                      {item.description}
                    </p>

                    <div
                      className={cn(
                        "mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4",
                        active && enter,
                      )}
                      style={active ? { animationDelay: `${CTA_DELAY}ms` } : undefined}
                    >
                      <a
                        href={item.primaryCta.href}
                        onClick={() =>
                          trackSelectContent("cta", item.primaryCta.label, {
                            position: "hero",
                            slide: index + 1,
                          })
                        }
                        className={cn(
                          "inline-flex h-13 w-full items-center justify-center rounded-full bg-boom px-8 text-base font-semibold text-ink hover:bg-boom-600 sm:w-auto",
                          pressableGlow,
                        )}
                      >
                        {item.primaryCta.label}
                      </a>
                      <a
                        href={item.secondaryCta.href}
                        onClick={() =>
                          trackSelectContent("cta", item.secondaryCta.label, {
                            position: "hero",
                            slide: index + 1,
                          })
                        }
                        className={cn(
                          "inline-flex h-13 w-full items-center justify-center rounded-full border border-white/70 px-8 text-base font-semibold text-white hover:bg-white hover:text-ink sm:w-auto",
                          pressable,
                        )}
                      >
                        {item.secondaryCta.label}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/*
       * Manubrio 3D: resta fermo mentre le slide cambiano sotto di lui. Solo da xl,
       * dove a destra del testo c'è spazio libero; non intercetta né click né drag.
       */}
      <Scene3D
        model="dumbbell"
        media="(min-width: 80rem)"
        glow
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[42%] pt-20 pb-28 xl:block 2xl:w-[40%]"
      />

      {/* Controlli: contatore + barre di avanzamento (sinistra), pausa e frecce (destra) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0">
        <div
          className="container-gb flex items-center justify-between gap-4 pb-6 motion-safe:animate-in motion-safe:fade-in duration-700 fill-mode-both sm:pb-8 lg:pb-10"
          style={{ animationDelay: `${CONTROLS_DELAY}ms` }}
        >
          <div
            className="pointer-events-auto flex items-center gap-4"
            onPointerEnter={handlePointerEnter}
            onPointerLeave={handlePointerLeave}
          >
            <p
              aria-hidden="true"
              className="hidden items-baseline font-display text-xl tracking-wider tabular-nums sm:flex"
            >
              <span className="grid overflow-clip text-white *:col-start-1 *:row-start-1">
                <AnimatePresence initial={false} custom={slide.direction}>
                  <motion.span
                    key={selected}
                    custom={slide.direction}
                    variants={roll}
                    initial="enter"
                    animate="center"
                    exit="exit"
                  >
                    {pad(selected + 1)}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="text-white/60">&nbsp;/ {pad(count)}</span>
            </p>

            {/* Una barra per slide: si riempie col tempo dell'autoplay e porta alla slide al click */}
            <div className="flex items-center gap-1.5">
              {slides.map((item, index) => {
                const isActive = index === selected;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      scrollTo(index);
                      trackSelectContent("hero_slider", `slide_${index + 1}`);
                    }}
                    aria-label={`${labels.goToSlide} ${index + 1}`}
                    aria-current={isActive ? "true" : undefined}
                    className="group/bar grid h-11 w-9 place-items-center sm:w-12 lg:w-16"
                  >
                    <span
                      className={cn(
                        "relative block h-0.5 w-full overflow-hidden rounded-full transition-colors duration-300",
                        isActive ? "bg-white/35" : "bg-white/20 group-hover/bar:bg-white/50",
                      )}
                    >
                      {index < selected ? <span className="absolute inset-0 bg-white/80" /> : null}
                      {isActive ? (
                        <motion.span
                          className="absolute inset-0 origin-left bg-boom motion-reduce:transform-none!"
                          style={{ scaleX: progress }}
                        />
                      ) : null}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className="pointer-events-auto flex items-center gap-3"
            onPointerEnter={handlePointerEnter}
            onPointerLeave={handlePointerLeave}
          >
            {autoplay && (
              <button
                type="button"
                onClick={() => {
                  setUserPaused((paused) => !paused);
                  trackSelectContent("hero_slider", userPaused ? "play" : "pause");
                }}
                aria-label={userPaused ? labels.playSlider : labels.pauseSlider}
                className={cn(controlClass, "animate-in fade-in zoom-in-90 duration-300")}
              >
                <span className="grid *:col-start-1 *:row-start-1">
                  <PauseIcon
                    aria-hidden="true"
                    className={cn(iconSwap, userPaused ? "scale-50 opacity-0 blur-[2px]" : "filter-none")}
                  />
                  <PlayIcon
                    aria-hidden="true"
                    className={cn(iconSwap, userPaused ? "filter-none" : "scale-50 opacity-0 blur-[2px]")}
                  />
                </span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                scrollPrev();
                trackSelectContent("hero_slider", "prev");
              }}
              aria-label={labels.prevSlide}
              className={controlClass}
            >
              <ArrowLeftIcon aria-hidden="true" className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => {
                scrollNext();
                trackSelectContent("hero_slider", "next");
              }}
              aria-label={labels.nextSlide}
              className={controlClass}
            >
              <ArrowRightIcon aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
