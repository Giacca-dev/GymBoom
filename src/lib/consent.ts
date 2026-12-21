/**
 * Consent Mode v2 — gestione consenso cookie per GymBoom.
 *
 * Quattro segnali richiesti da Google (EEA/UK/CH, obbligatori da marzo 2024):
 *   - ad_storage          → cookie pubblicitari (Google Ads remarketing/conversioni)
 *   - analytics_storage   → cookie analytics (GA4)
 *   - ad_user_data        → invio dati utente a Google per finalità pubblicitarie
 *   - ad_personalization  → personalizzazione annunci (remarketing)
 *
 * Flusso:
 *   1. Default `denied` impostato INLINE nel <head> (prima di GTM) — vedi layout.tsx
 *   2. L'utente sceglie dal banner → updateConsent() aggiorna i segnali via gtag()
 *   3. La scelta è persistita in localStorage (chiave `gb-consent-v1`)
 *   4. Al caricamento successivo, se esiste una scelta salvata, viene riapplicata
 *      subito (prima dell'idratazione React) tramite lo script inline in layout.tsx
 *
 * Riferimento: https://developers.google.com/tag-platform/security/guides/consent
 */

/** Chiave localStorage per persistere la scelta dell'utente. */
export const CONSENT_STORAGE_KEY = "gb-consent-v1";

/** Segnali Consent Mode v2. */
export type ConsentSignal =
  | "ad_storage"
  | "analytics_storage"
  | "ad_user_data"
  | "ad_personalization";

export type ConsentValue = "granted" | "denied";

/** Stato del consenso per ciascuna categoria. */
export interface ConsentState {
  /** Cookie analytics (GA4). */
  analytics: boolean;
  /** Cookie pubblicitari / marketing (Google Ads). */
  marketing: boolean;
}

/** Stato salvato in localStorage (include timestamp per future verifiche). */
export interface StoredConsent extends ConsentState {
  timestamp: string;
  version: 1;
}

/**
 * Window con gtag/dataLayer opzionali. Non usiamo `declare global` perché
 * @next/third-parties dichiara già `dataLayer?: Object[]` su Window:
 * due dichiarazioni globali con modificatori diversi farebbero fallire tsc.
 */
type ConsentWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

/**
 * Mappa lo stato del banner (analytics/marketing) ai quattro segnali
 * Consent Mode v2 richiesti da Google.
 */
export function consentStateToSignals(state: ConsentState): Record<ConsentSignal, ConsentValue> {
  const value = (granted: boolean): ConsentValue => (granted ? "granted" : "denied");
  return {
    analytics_storage: value(state.analytics),
    ad_storage: value(state.marketing),
    ad_user_data: value(state.marketing),
    ad_personalization: value(state.marketing),
  };
}

/** Stato "tutto negato" — usato come default prima della scelta dell'utente. */
export const DENIED_CONSENT: Record<ConsentSignal, ConsentValue> = {
  ad_storage: "denied",
  analytics_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
};

/**
 * Aggiorna i segnali di consenso tramite gtag("consent", "update", ...).
 * Richiede che gtag sia già stato caricato (GTM o script inline in layout).
 */
export function updateConsent(state: ConsentState): void {
  if (typeof window === "undefined") return;
  const gtag = (window as ConsentWindow).gtag;
  if (typeof gtag !== "function") return;
  gtag("consent", "update", consentStateToSignals(state));
}

/** Salva la scelta dell'utente in localStorage. */
export function saveConsent(state: ConsentState): void {
  if (typeof window === "undefined") return;
  const stored: StoredConsent = {
    ...state,
    timestamp: new Date().toISOString(),
    version: 1,
  };
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(stored));
  } catch {
    // localStorage non disponibile (es. modalità privata restrittiva): la scelta
    // vale solo per la sessione corrente, nessun errore bloccante.
  }
}

/** Legge la scelta salvata, se presente e valida. */
export function readSavedConsent(): ConsentState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredConsent;
    if (
      parsed?.version === 1 &&
      typeof parsed.analytics === "boolean" &&
      typeof parsed.marketing === "boolean"
    ) {
      return { analytics: parsed.analytics, marketing: parsed.marketing };
    }
    return null;
  } catch {
    return null;
  }
}

/** Cancella la scelta salvata (utile per test o reset). */
export function clearSavedConsent(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(CONSENT_STORAGE_KEY);
  } catch {
    // ignore
  }
}

/**
 * Script inline da iniettare in <head> PRIMA di GTM.
 * Imposta il default `denied` e, se esiste una scelta salvata, la riapplica
 * subito — così i tag Google partono già con il consenso corretto senza
 * attendere l'idratazione React.
 */
export const CONSENT_INLINE_SCRIPT = `(function(){var d=${JSON.stringify(DENIED_CONSENT)};window.dataLayer=window.dataLayer||[];function gtag(){window.dataLayer.push(arguments)}window.gtag=window.gtag||gtag;gtag("consent","default",d);gtag("set","ads_data_redaction",true);try{var raw=window.localStorage.getItem(${JSON.stringify(CONSENT_STORAGE_KEY)});if(raw){var p=JSON.parse(raw);if(p&&p.version===1&&typeof p.analytics==="boolean"&&typeof p.marketing==="boolean"){var v=function(b){return b?"granted":"denied"};gtag("consent","update",{analytics_storage:v(p.analytics),ad_storage:v(p.marketing),ad_user_data:v(p.marketing),ad_personalization:v(p.marketing)})}}}catch(e){}})();`;
