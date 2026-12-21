"use client";

import type { PointerEvent, ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

import { cn } from "@/lib/utils";

/** Molla dell'inclinazione: segue il puntatore senza tremare, torna in piano morbida. */
const TILT_SPRING = { stiffness: 220, damping: 22, mass: 0.6 } as const;

const GLARE = {
  /** Riflesso bianco: per card con foto o su fondo scuro. */
  light: "rgb(255 255 255 / 0.22)",
  /** Riflesso azzurro tenue: per card bianche, dove il bianco non si vedrebbe. */
  sky: "rgb(56 182 245 / 0.12)",
} as const;

export type TiltProps = {
  children: ReactNode;
  className?: string;
  /** Inclinazione massima in gradi sui due assi (default 7). */
  max?: number;
  /** Riflesso che segue il puntatore (default "light"); false per disattivarlo. */
  glare?: keyof typeof GLARE | false;
};

/**
 * Card che si inclina in prospettiva verso il puntatore, con un riflesso di luce
 * nel punto indicato. I figli con `[transform:translateZ(..)]` sporgono in
 * profondità (preserve-3d). Solo con mouse/penna: su touch e con
 * prefers-reduced-motion la card resta in piano.
 *
 * La rotazione usa `transform`: si combina con `hoverLift`, che anima `translate`.
 */
export function Tilt({ children, className, max = 7, glare = "light" }: TiltProps) {
  const reduce = useReducedMotion() === true;
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const hover = useMotionValue(0);

  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), TILT_SPRING);
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), TILT_SPRING);
  const glareOpacity = useSpring(hover, { stiffness: 180, damping: 26 });
  const gx = useTransform(px, (v) => `${v * 100}%`);
  const gy = useTransform(py, (v) => `${v * 100}%`);
  const glareBackground = useMotionTemplate`radial-gradient(circle at ${gx} ${gy}, ${
    glare ? GLARE[glare] : "transparent"
  }, transparent 65%)`;

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (reduce || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width);
    py.set((event.clientY - rect.top) / rect.height);
    hover.set(1);
  }

  function handlePointerLeave() {
    px.set(0.5);
    py.set(0.5);
    hover.set(0);
  }

  return (
    <motion.div
      className={cn("relative", className)}
      style={{ rotateX, rotateY, transformPerspective: 1000, transformStyle: "preserve-3d" }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {children}
      {glare ? (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit]"
          style={{ background: glareBackground, opacity: glareOpacity }}
        />
      ) : null}
    </motion.div>
  );
}
