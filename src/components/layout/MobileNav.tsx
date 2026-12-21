"use client";

import { useMemo, useRef, useState, type MouseEvent } from "react";
import { MenuIcon, XIcon } from "lucide-react";
import { nav, ui } from "@/content/site";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { pressableGlow } from "@/components/ui/motion/interactions";
import { trackSelectContent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { pinActiveSection, useActiveSection } from "./active-section";
import { Logo } from "./Logo";

const pad = (n: number) => String(n).padStart(2, "0");

/** Ingresso a cascata delle voci quando il pannello si apre (ms). */
const LINK_DELAY = 110;
const LINK_STAGGER = 45;

/** Menu mobile (< lg): Sheet laterale destro scuro con link grandi e CTA. */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  // Ancora da raggiungere dopo la chiusura del pannello (lo scroll lock va rilasciato prima).
  const pendingHash = useRef<string | null>(null);
  const hrefs = useMemo(() => nav.map((item) => item.href), []);
  const active = useActiveSection(hrefs);

  function handleNavigate(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (!href.startsWith("#")) return;
    event.preventDefault();
    pendingHash.current = href;
    setOpen(false);
  }

  function handleOpenChange(next: boolean) {
    if (next) trackSelectContent("utility", "mobile_menu_open");
    setOpen(next);
  }

  function handleOpenChangeComplete(isOpen: boolean) {
    const hash = pendingHash.current;
    if (isOpen || !hash) return;
    pendingHash.current = null;

    const target = document.getElementById(hash.slice(1));
    if (!target) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    pinActiveSection(hash);
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    window.history.pushState(null, "", hash);

    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  }

  return (
    <Sheet open={open} onOpenChange={handleOpenChange} onOpenChangeComplete={handleOpenChangeComplete}>
      <SheetTrigger
        aria-label={ui.openMenu}
        render={
          <Button
            variant="ghost"
            size="icon-lg"
            className="size-11 rounded-full text-white hover:bg-white/10 hover:text-white lg:hidden [&_svg:not([class*='size-'])]:size-6"
          />
        }
      >
        <MenuIcon aria-hidden="true" />
      </SheetTrigger>

      <SheetContent
        side="right"
        showCloseButton={false}
        finalFocus={() => pendingHash.current === null}
        className="dark w-[88%] gap-0 border-white/10 bg-ink p-0 text-white transition-[opacity,translate] duration-300 ease-boom data-ending-style:duration-200 data-ending-style:ease-exit sm:max-w-sm"
      >
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
          <Logo className="h-5" />
          <SheetClose
            aria-label={ui.closeMenu}
            render={
              <Button
                variant="ghost"
                size="icon-lg"
                className="size-11 rounded-full text-white hover:bg-white/10 hover:text-white [&_svg:not([class*='size-'])]:size-6"
              />
            }
          >
            <XIcon aria-hidden="true" />
          </SheetClose>
        </div>

        <SheetTitle className="sr-only">{ui.menuTitle}</SheetTitle>

        <nav aria-label={ui.primaryNav} className="flex-1 overflow-y-auto px-5 py-6">
          <ul className="flex flex-col">
            {nav.map((item, index) => {
              const current = item.href === active;
              return (
                <li
                  key={item.href}
                  className="border-b border-white/10 last:border-b-0 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-right-6 duration-500 ease-boom fill-mode-both"
                  style={{ animationDelay: `${LINK_DELAY + index * LINK_STAGGER}ms` }}
                >
                  <a
                    href={item.href}
                    aria-current={current ? "location" : undefined}
                    onClick={(event) => {
                      handleNavigate(event, item.href);
                      trackSelectContent("nav", item.label, { position: "mobile_menu" });
                    }}
                    className={cn(
                      "group flex items-baseline gap-4 py-3 font-display text-4xl tracking-wide uppercase transition-colors duration-200 hover:text-boom",
                      current && "text-boom",
                    )}
                  >
                    <span aria-hidden="true" className="font-sans text-xs font-semibold text-boom">
                      {pad(index + 1)}
                    </span>
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div
          className="border-t border-white/10 p-5 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 duration-500 ease-boom fill-mode-both"
          style={{ animationDelay: `${LINK_DELAY + nav.length * LINK_STAGGER}ms` }}
        >
          <a
            href={ui.joinCta.href}
            onClick={(event) => {
              handleNavigate(event, ui.joinCta.href);
              trackSelectContent("cta", ui.joinCta.label, { position: "mobile_menu" });
            }}
            className={cn(
              "flex h-12 w-full items-center justify-center rounded-full bg-boom px-6 text-base font-semibold text-ink hover:bg-boom-600",
              pressableGlow,
            )}
          >
            {ui.joinCta.label}
          </a>
        </div>
      </SheetContent>
    </Sheet>
  );
}
