"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import {
  CONSENT_STORAGE_KEY,
  readSavedConsent,
  saveConsent,
  updateConsent,
  type ConsentState,
} from "@/lib/consent";

interface ConsentContextValue {
  /** true quando l'utente ha espresso una scelta (salvata in localStorage). */
  hasChosen: boolean;
  /** Stato attuale del consenso (false/false se non ha ancora scelto). */
  consent: ConsentState;
  isBannerOpen: boolean;
  isSettingsOpen: boolean;
  openSettings: () => void;
  closeSettings: () => void;
  /** Salva la scelta, aggiorna Consent Mode e chiude banner/dialog. */
  applyConsent: (state: ConsentState) => void;
}

const ConsentContext = createContext<ConsentContextValue | null>(null);

/* ------------------------------------------------------------------
 * Store esterno su localStorage letto con useSyncExternalStore:
 * niente setState negli effect, idratazione consistente (server e primo
 * render client ritornano null → nessun mismatch), aggiornamento automatico
 * quando la scelta viene salvata o cambia da un altro tab.
 * ------------------------------------------------------------------ */

const listeners = new Set<() => void>();

function emitChange() {
  listeners.forEach((listener) => listener());
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

// Cache della snapshot: getSnapshot deve restituire lo STESSO riferimento
// finché il valore non cambia, altrimenti useSyncExternalStore loopa.
let cachedRaw: string | null | undefined;
let cachedConsent: ConsentState | null = null;

function getSnapshot(): ConsentState | null {
  const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedConsent = readSavedConsent();
  }
  return cachedConsent;
}

function getServerSnapshot(): ConsentState | null {
  return null;
}

/** Default quando l'utente non ha ancora scelto (riferimento stabile per useMemo). */
const DEFAULT_CONSENT: ConsentState = { analytics: false, marketing: false };

export function ConsentProvider({ children }: { children: ReactNode }) {
  const saved = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const hasChosen = saved !== null;
  const consent: ConsentState = saved ?? DEFAULT_CONSENT;
  // Il banner è visibile solo quando non c'è una scelta salvata e non è
  // aperto il dialog delle preferenze.
  const isBannerOpen = !hasChosen && !isSettingsOpen;

  const applyConsent = useCallback((state: ConsentState) => {
    saveConsent(state);
    updateConsent(state);
    setIsSettingsOpen(false);
    emitChange(); // notifica useSyncExternalStore (l'evento "storage" non scatta sullo stesso tab)
  }, []);

  const value = useMemo<ConsentContextValue>(
    () => ({
      hasChosen,
      consent,
      isBannerOpen,
      isSettingsOpen,
      openSettings: () => setIsSettingsOpen(true),
      closeSettings: () => setIsSettingsOpen(false),
      applyConsent,
    }),
    [hasChosen, consent, isBannerOpen, isSettingsOpen, applyConsent],
  );

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>;
}

export function useConsent(): ConsentContextValue {
  const ctx = useContext(ConsentContext);
  if (!ctx) throw new Error("useConsent deve essere usato dentro <ConsentProvider>");
  return ctx;
}
