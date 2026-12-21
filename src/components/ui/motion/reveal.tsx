"use client";

import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";

import { MOTION_EASE, REVEAL_DURATION, REVEAL_STAGGER, REVEAL_Y } from "./tokens";

/** Quota dell'elemento visibile per avviare l'ingresso. */
const DEFAULT_AMOUNT = 0.2;
/** Elementi che entrano nel viewport entro questa finestra (ms) formano un'unica cascata. */
const BATCH_WINDOW = 120;

const tags = {
  div: motion.div,
  section: motion.section,
  header: motion.header,
  ul: motion.ul,
  ol: motion.ol,
  li: motion.li,
  dl: motion.dl,
  p: motion.p,
} as const;

export type RevealTag = keyof typeof tags;

/** "fade-up": dissolvenza + salita; "none": l'elemento resta fermo e fa solo da trigger per le parti annidate. */
export type RevealEffect = "fade-up" | "none";
type GroupTag = "div" | "section" | "header" | "ul" | "ol" | "dl";

type RevealBaseProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  "aria-labelledby"?: string;
};

export type RevealProps = RevealBaseProps & {
  /** Tag HTML renderizzato (default "div"). */
  as?: RevealTag;
  /** Animazione dell'elemento stesso (default "fade-up"). */
  effect?: RevealEffect;
  /** Ritardo in secondi prima dell'ingresso. */
  delay?: number;
  /** Spostamento verticale iniziale in px (default 16). */
  y?: number;
  /** Quota dell'elemento visibile per avviare l'animazione (default 0.2). */
  amount?: number;
};

export type RevealGroupProps = RevealBaseProps & {
  /** Tag HTML renderizzato (default "div"). */
  as?: GroupTag;
  /** Ritardo in secondi prima del primo elemento di ogni cascata. */
  delay?: number;
  /** Intervallo fra elementi che entrano insieme, in secondi (default 0.07). */
  stagger?: number;
  /** Quota di ogni elemento visibile per avviarlo (default 0.2, fissata al primo render). */
  amount?: number;
};

export type RevealItemProps = RevealBaseProps & {
  /** Tag HTML renderizzato (default "div"). */
  as?: RevealTag;
  /** Animazione dell'elemento stesso (default "fade-up"). */
  effect?: RevealEffect;
  /** Ritardo extra in secondi, sommato a quello della cascata. */
  delay?: number;
  /** Spostamento verticale iniziale in px (default 16). */
  y?: number;
};

/*
 * Note su SSR / reduced-motion / no-JS:
 * - Lo stato iniziale ("hidden") è identico su server e client: niente mismatch
 *   di idratazione (useReducedMotion vale null sul server).
 * - Con prefers-reduced-motion l'elemento passa subito a "visible" (durata 0).
 * - Si animano solo opacity, transform e clip-path: nessun layout shift.
 * - Ogni elemento animato porta `data-reveal`: senza JS lo rende visibile il
 *   <noscript> del layout.
 *
 * Ritardi: in motion un `delay` scritto nella transition di un figlio SOSTITUISCE
 * quello ereditato dal genitore (non si somma). Per questo ogni parte animata
 * dichiara un ritardo assoluto, contato da quando scatta il suo trigger:
 * Reveal / RevealItem pubblicano il proprio momento di partenza in
 * RevealStartContext e le parti annidate (RevealImage inherit, RevealDraw,
 * RevealPop) ci sommano il proprio scarto.
 */

type OnEnter = (delay: number) => void;
type Register = (element: Element, onEnter: OnEnter) => () => void;

/** Presente dentro un RevealGroup: iscrive un elemento alla cascata del gruppo. */
const RevealGroupContext = createContext<Register | null>(null);

/** Momento (s) in cui parte il Reveal / RevealItem più vicino. */
const RevealStartContext = createContext(0);

/** Ritardo di partenza del Reveal / RevealItem che contiene il componente. */
export function useRevealStart() {
  return useContext(RevealStartContext);
}

function byDocumentOrder(a: Element, b: Element) {
  return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
}

/**
 * Un solo IntersectionObserver per gruppo. Ogni elemento parte quando entra
 * davvero nel viewport; quelli che entrano insieme (la stessa riga su desktop)
 * ricevono un ritardo crescente in ordine di documento. Su mobile, dove card e
 * colonne sono impilate, ognuna si anima quando la si raggiunge invece che
 * fuori schermo insieme alla prima.
 */
function useRevealBatch(delay: number, stagger: number, amount: number): Register {
  const timing = useRef({ delay, stagger });
  const store = useRef<{ observer: IntersectionObserver; handlers: Map<Element, OnEnter> } | null>(null);

  useEffect(() => {
    timing.current = { delay, stagger };
  }, [delay, stagger]);

  return useCallback<Register>(
    (element, onEnter) => {
      if (!store.current) {
        const handlers = new Map<Element, OnEnter>();
        let lastBatch = -Infinity;
        let count = 0;
        const observer = new IntersectionObserver(
          (entries) => {
            const entering = entries
              .filter((entry) => entry.isIntersecting && handlers.has(entry.target))
              .map((entry) => entry.target)
              .sort(byDocumentOrder);
            if (entering.length === 0) return;

            const now = performance.now();
            if (now - lastBatch > BATCH_WINDOW) count = 0;
            lastBatch = now;

            for (const target of entering) {
              const handler = handlers.get(target);
              handlers.delete(target);
              observer.unobserve(target);
              handler?.(timing.current.delay + count * timing.current.stagger);
              count += 1;
            }
          },
          { threshold: amount, rootMargin: "0px 0px -6% 0px" },
        );
        store.current = { observer, handlers };
      }

      const { observer, handlers } = store.current;
      handlers.set(element, onEnter);
      observer.observe(element);
      return () => {
        handlers.delete(element);
        observer.unobserve(element);
      };
    },
    [amount],
  );
}

type TriggerOptions = {
  /** Quota visibile per partire quando l'elemento non è in un RevealGroup. */
  amount?: number;
  /** Ritardo extra in secondi. */
  delay?: number;
  /** Niente trigger proprio: eredita "hidden"/"visible" dal genitore motion. */
  inherit?: boolean;
};

/**
 * Decide quando un elemento passa a "visible" e dopo quanti secondi (`start`):
 * - dentro un RevealGroup → quando entra nel viewport, con il ritardo della cascata;
 * - da solo → whileInView, una volta;
 * - con prefers-reduced-motion → subito;
 * - con `inherit` → mai da solo: segue il genitore motion (RevealItem, Reveal)
 *   e parte insieme a lui.
 */
export function useRevealTrigger({ amount = DEFAULT_AMOUNT, delay = 0, inherit = false }: TriggerOptions = {}) {
  const register = useContext(RevealGroupContext);
  const parentStart = useContext(RevealStartContext);
  const reduce = useReducedMotion() === true;
  const ref = useRef<HTMLDivElement>(null);
  const [groupDelay, setGroupDelay] = useState<number | null>(null);
  const grouped = register !== null && !inherit;

  useEffect(() => {
    const element = ref.current;
    if (!grouped || !register || !element || reduce) return;
    return register(element, setGroupDelay);
  }, [grouped, register, reduce]);

  if (inherit) return { ref, reduce, start: reduce ? 0 : parentStart, trigger: {} };
  if (reduce) {
    return { ref, reduce, start: 0, trigger: { initial: "hidden", animate: "visible" } as const };
  }
  if (grouped) {
    return {
      ref,
      reduce,
      start: (groupDelay ?? 0) + delay,
      trigger: { initial: "hidden", animate: groupDelay === null ? "hidden" : "visible" } as const,
    };
  }
  return {
    ref,
    reduce,
    start: delay,
    trigger: { initial: "hidden", whileInView: "visible", viewport: { once: true, amount } } as const,
  };
}

/** Dissolvenza + salita breve, che parte dopo `start` secondi. */
function fadeUp(effect: RevealEffect, y: number, reduce: boolean, start: number): Variants {
  if (effect === "none") return { hidden: {}, visible: {} };
  return {
    hidden: { opacity: 0, y },
    visible: {
      opacity: 1,
      y: 0,
      transition: reduce ? { duration: 0 } : { duration: REVEAL_DURATION, ease: MOTION_EASE, delay: start },
    },
  };
}

/** Fade + salita quando l'elemento entra nel viewport (una volta). Trigger sempre proprio. */
export function Reveal({
  children,
  as = "div",
  effect = "fade-up",
  className,
  delay = 0,
  y = REVEAL_Y,
  amount = DEFAULT_AMOUNT,
  ...aria
}: RevealProps) {
  const reduce = useReducedMotion() === true;
  const Component = tags[as] as typeof motion.div;
  const start = reduce ? 0 : delay;
  const trigger = reduce
    ? ({ initial: "hidden", animate: "visible" } as const)
    : ({ initial: "hidden", whileInView: "visible", viewport: { once: true, amount } } as const);

  return (
    <Component data-reveal="" className={className} variants={fadeUp(effect, y, reduce, start)} {...trigger} {...aria}>
      <RevealStartContext value={start}>{children}</RevealStartContext>
    </Component>
  );
}

/**
 * Contenitore di una cascata: non si anima, coordina i RevealItem / RevealText /
 * RevealImage che contiene (a qualsiasi profondità).
 */
export function RevealGroup({
  children,
  as = "div",
  className,
  delay = 0,
  stagger = REVEAL_STAGGER,
  amount = DEFAULT_AMOUNT,
  ...aria
}: RevealGroupProps) {
  const register = useRevealBatch(delay, stagger, amount);
  return (
    <RevealGroupContext value={register}>
      {createElement(as, { className, ...aria }, children)}
    </RevealGroupContext>
  );
}

/** Elemento di una cascata: parte quando entra nel viewport (fuori da un gruppo si comporta come Reveal). */
export function RevealItem({
  children,
  as = "div",
  effect = "fade-up",
  className,
  delay = 0,
  y = REVEAL_Y,
  ...aria
}: RevealItemProps) {
  const { ref, reduce, start, trigger } = useRevealTrigger({ delay });
  const Component = tags[as] as typeof motion.div;

  return (
    <Component
      ref={ref}
      data-reveal=""
      className={className}
      variants={fadeUp(effect, y, reduce, start)}
      {...trigger}
      {...aria}
    >
      <RevealStartContext value={start}>{children}</RevealStartContext>
    </Component>
  );
}
