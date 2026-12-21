"use client";

import Link from "next/link";
import { Cookie } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useConsent } from "@/components/cookie/ConsentProvider";
import { cookieBanner } from "@/content/cookie";

/**
 * Banner di consenso cookie — barra in basso, stile GymBoom (dark, accento boom).
 * Compare solo finché l'utente non ha espresso una scelta.
 * Tre azioni: Accetta tutti / Rifiuta / Gestisci preferenze (apre il dialog).
 */
export function CookieBanner() {
  const { isBannerOpen, openSettings, applyConsent } = useConsent();

  if (!isBannerOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-banner-title"
      aria-describedby="cookie-banner-desc"
      className="dark fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink text-white shadow-[0_-8px_40px_rgb(0_0_0_/_0.45)]"
    >
      <div className="container-gb flex flex-col gap-5 py-6 lg:flex-row lg:items-center lg:gap-10">
        {/* Testo */}
        <div className="flex-1">
          <p
            id="cookie-banner-title"
            className="flex items-center gap-2.5 font-display text-lg tracking-wide uppercase"
          >
            <Cookie aria-hidden="true" className="size-5 text-boom" />
            {cookieBanner.title}
          </p>
          <p id="cookie-banner-desc" className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-dark">
            {cookieBanner.description}{" "}
            <Link
              href={cookieBanner.policyLinkHref}
              className="rounded-sm text-white underline underline-offset-4 transition-colors hover:text-boom"
            >
              {cookieBanner.policyLinkLabel}
            </Link>
            .
          </p>
        </div>

        {/* Azioni */}
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center lg:shrink-0">
          <Button
            variant="ghost"
            onClick={openSettings}
            className="border border-white/15 text-white hover:border-boom hover:bg-transparent hover:text-boom"
          >
            {cookieBanner.manageLabel}
          </Button>
          <Button
            variant="ghost"
            onClick={() => applyConsent({ analytics: false, marketing: false })}
            className="border border-white/15 text-white hover:border-white/40 hover:bg-transparent"
          >
            {cookieBanner.rejectAllLabel}
          </Button>
          <Button
            onClick={() => applyConsent({ analytics: true, marketing: true })}
            className="bg-boom text-ink hover:bg-boom-600"
          >
            {cookieBanner.acceptAllLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
