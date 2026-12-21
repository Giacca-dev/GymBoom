"use client";

import { Fragment } from "react";
import { motion, stagger, type Variants } from "motion/react";

import { useRevealTrigger } from "./reveal";
import { MOTION_EASE, TEXT_DURATION, TEXT_STAGGER } from "./tokens";

const tags = { h1: motion.h1, h2: motion.h2, h3: motion.h3, p: motion.p } as const;

export type RevealTextProps = {
  /** Testo del titolo: viene diviso in parole, ognuna con la propria maschera. */
  text: string;
  /** Tag renderizzato (default "h2"). */
  as?: keyof typeof tags;
  className?: string;
  id?: string;
  /** Ritardo extra in secondi rispetto all'ingresso nel viewport o nella cascata. */
  delay?: number;
  /** Quota visibile per partire quando non è dentro un RevealGroup (default 0.5). */
  amount?: number;
};

/**
 * Titolo display che entra parola per parola: ogni parola sale dalla propria
 * maschera (`.reveal-mask`), con un piccolo intervallo fra l'una e l'altra.
 * Per screen reader e motori di ricerca resta un unico titolo: le parole sono
 * span in linea separati da spazi veri.
 */
export function RevealText({ text, as = "h2", className, id, delay = 0, amount = 0.5 }: RevealTextProps) {
  const { ref, reduce, start, trigger } = useRevealTrigger({ amount, delay });
  const Component = tags[as] as typeof motion.div;
  const words = text.split(/\s+/).filter(Boolean);

  // Le parole non dichiarano un proprio delay: ricevono quello calcolato qui.
  const line: Variants = {
    hidden: {},
    visible: {
      transition: reduce ? {} : { delayChildren: stagger(TEXT_STAGGER, { startDelay: start }) },
    },
  };

  const word: Variants = {
    hidden: { y: "118%", opacity: 0 },
    visible: {
      y: "0%",
      opacity: 1,
      transition: reduce
        ? { duration: 0 }
        : {
            y: { duration: TEXT_DURATION, ease: MOTION_EASE },
            opacity: { duration: 0.3, ease: "easeOut" },
          },
    },
  };

  return (
    <Component ref={ref} id={id} className={className} variants={line} {...trigger}>
      {words.map((value, index) => (
        <Fragment key={index}>
          {index > 0 ? " " : null}
          <span className="reveal-mask">
            <motion.span data-reveal="" className="inline-block" variants={word}>
              {value}
            </motion.span>
          </span>
        </Fragment>
      ))}
    </Component>
  );
}
