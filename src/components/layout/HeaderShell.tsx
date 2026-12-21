"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const SCROLL_THRESHOLD = 24;

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

const getSnapshot = () => window.scrollY > SCROLL_THRESHOLD;
const getServerSnapshot = () => false;

type HeaderShellProps = { children: ReactNode };

/** Header fisso: trasparente sopra l'hero, pieno + blur dopo 24px di scroll. */
export function HeaderShell({ children }: HeaderShellProps) {
  const scrolled = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <header
      data-scrolled={scrolled ? "" : undefined}
      className={cn(
        "dark fixed inset-x-0 top-0 z-40 border-b text-white transition-[background-color,border-color,backdrop-filter] duration-300 ease-boom",
        scrolled
          ? "border-white/10 bg-ink/85 backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      {children}
    </header>
  );
}
