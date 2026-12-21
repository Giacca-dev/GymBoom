"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";

import { cn } from "@/lib/utils";

export type ParallaxImageProps = {
  src: string;
  /** Sfondo decorativo: alt vuoto di default. */
  alt?: string;
  sizes?: string;
  /** Classi dell'immagine (opacità, filtri). */
  className?: string;
  /** Escursione verticale in % dell'altezza del livello (default 8, massimo ~11). */
  strength?: number;
};

/**
 * Foto di sfondo con parallasse leggera: scorre più lenta del contenuto mentre la
 * sezione attraversa il viewport. Solo per sfondi decorativi (mai testo o
 * controlli). Il livello è alto il 130% della sezione, così i bordi non si
 * vedono mai. Con prefers-reduced-motion resta ferma (transform annullato in CSS,
 * quindi nessuna differenza fra HTML del server e del client).
 */
export function ParallaxImage({ src, alt = "", sizes = "100vw", className, strength = 8 }: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);

  return (
    <div ref={ref} aria-hidden="true" className="absolute inset-0 -z-20 overflow-hidden">
      <motion.div
        className="absolute inset-x-0 -top-[15%] -bottom-[15%] motion-reduce:transform-none!"
        style={{ y }}
      >
        <Image src={src} alt={alt} fill sizes={sizes} className={cn("object-cover", className)} />
      </motion.div>
    </div>
  );
}
