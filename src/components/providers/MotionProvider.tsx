"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

/**
 * Config globale di motion: con prefers-reduced-motion attivo, le animazioni di
 * transform e layout (sottolineatura del menu, contatore dell'hero…) diventano
 * istantanee anche dove un componente non lo gestisce a mano.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
