import { TrackedLink } from "@/components/analytics/TrackedLink";
import { pressableGlow } from "@/components/ui/motion/interactions";
import { nav, ui } from "@/content/site";
import { cn } from "@/lib/utils";
import { HeaderShell } from "./HeaderShell";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { NavLinks } from "./NavLinks";

export function Header() {
  return (
    <>
      <a
        href="#contenuto"
        className="sr-only rounded-full bg-boom px-5 py-3 text-sm font-semibold text-ink shadow-card focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60]"
      >
        {ui.skipToContent}
      </a>

      <HeaderShell>
        {/* Ingresso al caricamento (CSS, prima dell'idratazione): scende di 8px e appare insieme all'hero */}
        <div className="container-gb flex h-16 items-center justify-between gap-4 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-2 duration-700 ease-boom fill-mode-both lg:h-20 lg:gap-8">
          <a href="#home" className="shrink-0 rounded-sm">
            <Logo className="h-5 sm:h-6" />
          </a>

          <NavLinks items={nav} label={ui.primaryNav} />

          <div className="flex items-center gap-2 sm:gap-3">
            <TrackedLink
              event="select_content"
              params={{ content_type: "cta", item_id: ui.joinCta.label, position: "header" }}
              href={ui.joinCta.href}
              className={cn(
                "hidden h-11 items-center rounded-full bg-boom px-6 text-sm font-semibold text-ink hover:bg-boom-600 sm:inline-flex",
                pressableGlow,
              )}
            >
              {ui.joinCta.label}
            </TrackedLink>
            <MobileNav />
          </div>
        </div>
      </HeaderShell>
    </>
  );
}
