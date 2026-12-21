"use client";

import { useMemo } from "react";
import { motion } from "motion/react";

import type { NavItem } from "@/content/types";
import { trackSelectContent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

import { pinActiveSection, useActiveSection } from "./active-section";

type NavLinksProps = {
  items: NavItem[];
  /** Nome accessibile della navigazione. */
  label: string;
};

/**
 * Menu desktop (lg+). La voce della sezione in lettura è evidenziata
 * (aria-current) e la sua sottolineatura azzurra scorre da una voce all'altra
 * (layoutId). All'hover sulle altre voci una linea entra da sinistra ed esce verso destra.
 */
export function NavLinks({ items, label }: NavLinksProps) {
  const hrefs = useMemo(() => items.map((item) => item.href), [items]);
  const active = useActiveSection(hrefs);

  return (
    <nav aria-label={label} className="hidden lg:block">
      <ul className="flex items-center gap-6 xl:gap-8">
        {items.map((item) => {
          const current = item.href === active;
          return (
            <li key={item.href}>
              <a
                href={item.href}
                aria-current={current ? "location" : undefined}
                onClick={() => {
                  pinActiveSection(item.href);
                  trackSelectContent("nav", item.label, { position: "header" });
                }}
                className={cn(
                  "relative inline-block py-2 text-sm font-medium transition-colors duration-200 hover:text-white focus-visible:text-white",
                  current
                    ? "text-white"
                    : "text-white/75 after:absolute after:bottom-1 after:left-0 after:h-0.5 after:w-full after:origin-right after:scale-x-0 after:bg-boom/70 after:transition-transform after:duration-300 after:ease-boom hover:after:origin-left hover:after:scale-x-100 focus-visible:after:origin-left focus-visible:after:scale-x-100 motion-reduce:after:transition-none",
                )}
              >
                {item.label}
                {current ? (
                  <motion.span
                    layoutId="nav-current"
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-1 h-0.5 rounded-full bg-boom"
                    transition={{ type: "spring", stiffness: 480, damping: 38 }}
                  />
                ) : null}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
