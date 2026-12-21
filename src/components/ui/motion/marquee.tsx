"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from "motion/react";

import { cn } from "@/lib/utils";

export type MarqueeProps = {
  /** Contenuto di UNA copia del nastro (con `as="ul"` passare dei `<li>`). */
  children: ReactNode;
  /** Secondi per scorrere una copia alla velocità base (default 30). */
  duration?: number;
  /** Rallenta fino a fermarsi al passaggio del mouse / focus interno (default true). */
  pauseOnHover?: boolean;
  /**
   * Copie del contenuto per ciascuna metà del nastro (default 1). Alzarlo se il
   * contenuto è più corto della viewport più larga, per non lasciare buchi.
   */
  repeat?: number;
  /** Elemento di ogni copia (default "div"). */
  as?: "div" | "ul";
  /** Classi del contenitore esterno (sfondo, padding, colore). */
  className?: string;
  /** Classi applicate a ogni copia del contenuto. */
  trackClassName?: string;
  /** Accelera e si inclina leggermente seguendo la velocità dello scroll (default true). */
  scrollBoost?: boolean;
};

/** Velocità di scroll (px/s) oltre la quale l'effetto è al massimo. */
const MAX_SCROLL_SPEED = 3000;
/** Moltiplicatore extra alla massima velocità di scroll. */
const MAX_BOOST = 4;
/** Inclinazione massima del nastro (gradi). */
const MAX_SKEW = 4;

/**
 * Nastro a scorrimento infinito che reagisce allo scroll: scorre piano da solo,
 * accelera e si inclina quando la pagina scorre veloce, poi torna calmo.
 * Il nastro contiene 2 × repeat copie identiche: metà larghezza = un giro esatto.
 * - Solo la prima copia è esposta alle tecnologie assistive.
 * - Fermo fuori dal viewport (nessun lavoro per frame inutile).
 * - Con prefers-reduced-motion: fermo, resta solo la prima copia, centrata e a capo.
 */
export function Marquee({
  children,
  duration = 30,
  pauseOnHover = true,
  repeat = 1,
  as: Copy = "div",
  className,
  trackClassName,
  scrollBoost = true,
}: MarqueeProps) {
  const copies = Math.max(1, Math.round(repeat)) * 2;
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { margin: "100px 0px" });
  const reduce = useReducedMotion();

  // Posizione del nastro in % della sua larghezza: [-50, 0) è un giro completo.
  const offset = useMotionValue(0);
  const x = useTransform(offset, (value) => `${wrap(-50, 0, value)}%`);

  // Velocità dello scroll addolcita da una molla → spinta e inclinazione.
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const boost = useTransform(smoothVelocity, [-MAX_SCROLL_SPEED, 0, MAX_SCROLL_SPEED], [MAX_BOOST, 0, MAX_BOOST]);
  const skewX = useTransform(smoothVelocity, [-MAX_SCROLL_SPEED, 0, MAX_SCROLL_SPEED], [MAX_SKEW, 0, -MAX_SKEW]);

  // Pausa morbida: la velocità scende a 0 con una molla invece di bloccarsi di colpo.
  const hold = useMotionValue(1);
  const throttle = useSpring(hold, { stiffness: 200, damping: 30 });

  useAnimationFrame((_, delta) => {
    if (reduce || !inView) return;
    const speed = 50 / duration; // % della larghezza del nastro al secondo
    const factor = (1 + (scrollBoost ? boost.get() : 0)) * throttle.get();
    offset.set(offset.get() - speed * factor * (delta / 1000));
  });

  const pauseHandlers = pauseOnHover
    ? {
        onPointerEnter: () => hold.set(0),
        onPointerLeave: () => hold.set(1),
        onFocus: () => hold.set(0),
        onBlur: () => hold.set(1),
      }
    : {};

  return (
    <div ref={rootRef} className={cn("overflow-hidden", className)} {...pauseHandlers}>
      <motion.div
        style={{ x, skewX: scrollBoost ? skewX : 0 }}
        className="flex w-max will-change-transform motion-reduce:w-full motion-reduce:transform-none! motion-reduce:justify-center"
      >
        {Array.from({ length: copies }, (_, index) => (
          <Copy
            key={index}
            aria-hidden={index > 0 ? true : undefined}
            className={cn(
              "flex shrink-0 items-center",
              index === 0
                ? "motion-reduce:min-w-0 motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center"
                : "motion-reduce:hidden",
              trackClassName,
            )}
          >
            {children}
          </Copy>
        ))}
      </motion.div>
    </div>
  );
}
