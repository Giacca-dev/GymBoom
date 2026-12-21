"use client";

import { useEffect, useMemo, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

import { COUNT_UP_DURATION } from "./tokens";

/** Decelerazione lunga: le ultime cifre "si posano" invece di fermarsi di colpo. */
const COUNT_EASE = [0.16, 1, 0.3, 1] as const;

export type CountUpProps = {
  /** Valore finale. */
  value: number;
  /** Testo dopo il numero ("+", "h", "%"…). */
  suffix?: string;
  /** Cifre decimali mostrate (default 0). */
  decimals?: number;
  /** Durata del conteggio in secondi (default 1.6, vedi design-spec §4). */
  duration?: number;
  /** Ritardo prima di partire, in secondi (default 0). */
  delay?: number;
  /** Testo per gli screen reader al posto del valore formattato (es. "4,9 su 5"). */
  srLabel?: string;
  className?: string;
};

/**
 * Contatore animato 0 → value quando entra nel viewport (una volta).
 *
 * - SSR / no-JS / reduced-motion: mostra subito il valore finale formattato (it-IT,
 *   separatore delle migliaia anche sotto le 10.000: "6.500", come nel resto del sito).
 * - Niente layout shift: una copia invisibile del valore finale fissa la larghezza,
 *   il numero animato è sovrapposto (absolute, allineato a destra, tabular-nums).
 * - Il numero animato è aria-hidden: gli screen reader leggono solo il valore finale.
 * - Il testo viene aggiornato direttamente sul nodo DOM: nessun re-render per frame.
 */
export function CountUp({
  value,
  suffix = "",
  decimals = 0,
  duration = COUNT_UP_DURATION,
  delay = 0,
  srLabel,
  className,
}: CountUpProps) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(rootRef, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const format = useMemo(
    () =>
      new Intl.NumberFormat("it-IT", {
        useGrouping: "always",
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      }),
    [decimals],
  );
  const final = format.format(value);

  useEffect(() => {
    const node = numberRef.current;
    if (!node || reduce) return;

    // Fuori viewport (il caso normale: sezione sotto la piega) → prepara lo 0.
    if (!inView) {
      node.textContent = format.format(0);
      return;
    }

    const controls = animate(0, value, {
      duration,
      delay,
      ease: COUNT_EASE,
      onUpdate: (latest) => {
        node.textContent = format.format(latest);
      },
    });

    return () => {
      controls.stop();
      node.textContent = format.format(value);
    };
  }, [inView, reduce, value, duration, delay, format]);

  return (
    <span ref={rootRef} className={cn("whitespace-nowrap", className)}>
      <span aria-hidden="true" className="relative inline-block tabular-nums">
        <span className="invisible">{final}</span>
        <span ref={numberRef} className="absolute top-0 right-0">
          {final}
        </span>
      </span>
      {suffix ? <span aria-hidden="true">{suffix}</span> : null}
      <span className="sr-only">{srLabel ?? `${final}${suffix}`}</span>
    </span>
  );
}
