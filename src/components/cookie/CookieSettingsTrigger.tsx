"use client";

import { Settings2 } from "lucide-react";

import { useConsent } from "@/components/cookie/ConsentProvider";

/**
 * Pulsante "Gestione cookie" per il footer — apre il dialog delle preferenze.
 * Client component minimale: il Footer resta un Server Component.
 */
export function CookieSettingsTrigger({ label }: { label: string }) {
  const { openSettings } = useConsent();

  return (
    <button
      type="button"
      onClick={openSettings}
      className="inline-flex items-center gap-1.5 rounded-sm text-muted-dark transition-colors duration-300 hover:text-white"
    >
      <Settings2 aria-hidden="true" className="size-3.5" />
      {label}
    </button>
  );
}
