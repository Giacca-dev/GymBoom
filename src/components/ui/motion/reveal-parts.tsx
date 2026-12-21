"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";

import { cn } from "@/lib/utils";

import { useRevealStart, useRevealTrigger } from "./reveal";
import { DRAW_DURATION, MOTION_EASE, WIPE_DURATION } from "./tokens";

export type RevealImageProps = {
  children: ReactNode;
  /** Posizione e dimensioni del riquadro, es. "absolute inset-0" (deve essere posizionato). */
  className?: string;
  /** Inclinazione del bordo della tendina, in % della larghezza (default 30; ~40 per foto verticali). */
  slant?: number;
  /** Segue lo stato del genitore motion (Reveal / RevealItem) invece di un trigger proprio. */
  inherit?: boolean;
  /** Ritardo extra in secondi (solo con trigger proprio). */
  delay?: number;
  /** Quota visibile per partire con trigger proprio fuori da un gruppo (default 0.25). */
  amount?: number;
};

/** Margine (%) oltre il riquadro: la tendina scopre anche l'ombra del riquadro. */
const OVERSCAN = 12;

/**
 * Foto che entra con una tendina diagonale da sinistra, il bordo inclinato come
 * la scintilla "/" del logo, mentre l'immagine si assesta (scala 1.15 → 1).
 * A fine corsa il clip-path viene rimosso (niente ombre o focus ring tagliati).
 */
export function RevealImage({
  children,
  className,
  slant = 30,
  inherit = false,
  delay = 0,
  amount = 0.25,
}: RevealImageProps) {
  const { ref, reduce, start, trigger } = useRevealTrigger({ amount, delay, inherit });

  const lo = -OVERSCAN;
  const hi = 100 + OVERSCAN;
  const frame: Variants = {
    hidden: { clipPath: `polygon(${lo}% ${lo}%, ${lo}% ${lo}%, ${lo - slant}% ${hi}%, ${lo}% ${hi}%)` },
    visible: {
      clipPath: `polygon(${lo}% ${lo}%, ${hi + slant}% ${lo}%, ${hi}% ${hi}%, ${lo}% ${hi}%)`,
      transitionEnd: { clipPath: "none" },
      transition: reduce ? { duration: 0 } : { duration: WIPE_DURATION, ease: MOTION_EASE, delay: start },
    },
  };

  const photo: Variants = {
    hidden: { scale: 1.15 },
    visible: {
      scale: 1,
      transition: reduce ? { duration: 0 } : { duration: WIPE_DURATION * 1.3, ease: MOTION_EASE, delay: start },
    },
  };

  return (
    <motion.div
      ref={ref}
      data-reveal=""
      className={cn("overflow-hidden", className)}
      variants={frame}
      {...trigger}
    >
      <motion.div data-reveal="" className="absolute inset-0" variants={photo}>
        {children}
      </motion.div>
    </motion.div>
  );
}

const DRAW_FROM = {
  left: "inset(0% 100% 0% 0%)",
  center: "inset(0% 50% 0% 50%)",
  bottom: "inset(100% 0% 0% 0%)",
} as const;

export type RevealDrawProps = {
  className?: string;
  children?: ReactNode;
  /** Da dove parte il tratto: "left" o "center" per linee orizzontali, "bottom" per segni verticali. */
  from?: "left" | "center" | "bottom";
  /** Ritardo in secondi rispetto alla partenza del genitore. */
  delay?: number;
  duration?: number;
};

/**
 * Linea o segno che si disegna (clip-path): divisori, timeline, stelle, scintilla.
 * Va dentro un Reveal / RevealItem e ne eredita lo stato. Decorativo (aria-hidden).
 */
export function RevealDraw({
  className,
  children,
  from = "left",
  delay = 0,
  duration = DRAW_DURATION,
}: RevealDrawProps) {
  const reduce = useReducedMotion() === true;
  const start = useRevealStart() + delay;
  const variants: Variants = {
    hidden: { clipPath: DRAW_FROM[from] },
    visible: {
      clipPath: "inset(0% 0% 0% 0%)",
      transition: reduce ? { duration: 0 } : { duration, ease: MOTION_EASE, delay: start },
    },
  };

  return (
    <motion.span aria-hidden="true" data-reveal="" className={cn("block", className)} variants={variants}>
      {children}
    </motion.span>
  );
}

export type RevealPopProps = {
  children: ReactNode;
  className?: string;
  /** Ritardo in secondi rispetto alla partenza del genitore. */
  delay?: number;
};

/**
 * Piccolo "pop" con molla (scala 0.8 → 1 + dissolvenza) per badge e pulsanti
 * sovrapposti a una foto. Va dentro un Reveal / RevealItem e ne eredita lo stato.
 */
export function RevealPop({ children, className, delay = 0 }: RevealPopProps) {
  const reduce = useReducedMotion() === true;
  const start = useRevealStart() + delay;
  const variants: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: reduce
        ? { duration: 0 }
        : {
            scale: { type: "spring", stiffness: 320, damping: 20, delay: start },
            opacity: { duration: 0.25, delay: start },
          },
    },
  };

  return (
    <motion.div data-reveal="" className={className} variants={variants}>
      {children}
    </motion.div>
  );
}
