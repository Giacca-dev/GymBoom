"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useConsent } from "@/components/cookie/ConsentProvider";
import { cookieSettings } from "@/content/cookie";
import type { ConsentState } from "@/lib/consent";
import { cn } from "@/lib/utils";

/**
 * Dialog "Gestisci preferenze cookie" — apribile dal banner e dal link
 * "Gestione cookie" nel footer. Tre categorie: necessarie (sempre attive),
 * analytics e marketing (toggle). Al salvataggio aggiorna Consent Mode v2.
 *
 * Il form interno viene montato solo a dialog aperto (render condizionale):
 * i toggle si inizializzano dallo stato salvato a ogni apertura, senza effect.
 */
export function CookieSettings() {
  const { isSettingsOpen, closeSettings } = useConsent();

  return (
    <Dialog open={isSettingsOpen} onOpenChange={(open) => (open ? undefined : closeSettings())}>
      {isSettingsOpen && <CookieSettingsForm />}
    </Dialog>
  );
}

function CookieSettingsForm() {
  const { consent, closeSettings, applyConsent } = useConsent();
  const [analytics, setAnalytics] = useState(consent.analytics);
  const [marketing, setMarketing] = useState(consent.marketing);

  const handleSave = () => {
    const next: ConsentState = { analytics, marketing };
    applyConsent(next);
  };

  return (
    <DialogContent className="dark max-h-[85vh] overflow-y-auto border border-white/10 bg-ink text-white sm:max-w-lg">
      <DialogHeader>
        <DialogTitle className="font-display text-xl tracking-wide uppercase">
          {cookieSettings.title}
        </DialogTitle>
        <DialogDescription className="text-muted-dark">
          {cookieSettings.description}
        </DialogDescription>
      </DialogHeader>

      <ul className="mt-2 divide-y divide-white/10">
        {cookieSettings.categories.map((category) => {
          const checked =
            category.id === "necessary" ? true : category.id === "analytics" ? analytics : marketing;
          const onChange = (value: boolean) => {
            if (category.id === "analytics") setAnalytics(value);
            if (category.id === "marketing") setMarketing(value);
          };
          return (
            <li key={category.id} className="flex items-start justify-between gap-6 py-4">
              <div>
                <p className="font-semibold text-white">{category.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-dark">{category.description}</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={checked}
                aria-label={category.title}
                disabled={category.locked}
                onClick={() => onChange(!checked)}
                className={cn(
                  "relative mt-1 inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-300",
                  checked ? "bg-boom" : "bg-white/15",
                  category.locked ? "cursor-not-allowed opacity-60" : "cursor-pointer",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "inline-block size-4 transform rounded-full bg-white shadow transition-transform duration-300",
                    checked ? "translate-x-6" : "translate-x-1",
                  )}
                />
              </button>
            </li>
          );
        })}
      </ul>

      <DialogFooter className="border-white/10 bg-transparent">
        <Button
          variant="ghost"
          onClick={closeSettings}
          className="border border-white/15 text-white hover:border-white/40 hover:bg-transparent"
        >
          {cookieSettings.cancelLabel}
        </Button>
        <Button onClick={handleSave} className="bg-boom text-ink hover:bg-boom-600">
          {cookieSettings.saveLabel}
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}
