/**
 * Tracking eventi tramite dataLayer di Google Tag Manager (GTM-55TWMB34).
 *
 * Come funziona:
 *   1. Il codice del sito spinge eventi nel `dataLayer` con trackEvent()/trackSelectContent()
 *   2. In GTM, un trigger "Custom Event" intercetta il nome evento
 *   3. Un tag "Google Analytics: GA4 Event" lo invia alla proprietà GA4 G-VFL89E2D9F
 *
 * IMPORTANTE: il push nel dataLayer da solo NON invia nulla a GA4 — senza i
 * tag/trigger configurati in GTM gli eventi restano solo nel dataLayer.
 * La configurazione GTM completa è documentata in `docs/gtm-event-tracking.md`.
 *
 * Consent Mode v2: gli eventi vengono racolti da GA4 solo con consenso
 * analytics granted (i tag GA4 rispettano i segnali di consenso).
 *
 * Convenzione nomi evento (decisa il 21/12/2026):
 *   - eventi STANDARD GA4 dove esistono: select_content (CTA, nav, social, tab,
 *     FAQ, slider), sign_up (newsletter), video_start (play video)
 *   - eventi CUSTOM solo dove GA4 non ha uno standard: gb_phone_click,
 *     gb_email_click, gb_maps_click
 */

/** Window con dataLayer tipizzato. Niente `declare global`: @next/third-parties
 *  dichiara già `dataLayer?: Object[]` su Window e un secondo declare globale
 *  farebbe fallire tsc (stessa scelta di consent.ts). */
type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
};

/** Parametri evento: solo tipi primitivi (GA4 non accetta oggetti annidati). */
export type EventParams = Record<string, string | number | boolean>;

/**
 * Spinge un evento nel dataLayer di GTM.
 * Safe su SSR (nel server non fa nulla) e se dataLayer non esiste ancora (lo crea).
 */
export function trackEvent(event: string, params: EventParams = {}): void {
  if (typeof window === "undefined") return;
  const w = window as AnalyticsWindow;
  w.dataLayer = w.dataLayer ?? [];
  w.dataLayer.push({ event, ...params });
}

/**
 * Evento GA4 standard `select_content` — usato per: click CTA, link di navigazione,
 * click social, cambio tab corsi, apertura FAQ, controlli slider hero.
 *
 * @param contentType es. "cta" | "nav" | "social" | "program_tab" | "faq" | "hero_slider" | "utility"
 * @param itemId      es. label della CTA, nome del programma, domanda FAQ...
 */
export function trackSelectContent(
  contentType: string,
  itemId: string,
  params: EventParams = {},
): void {
  trackEvent("select_content", { content_type: contentType, item_id: itemId, ...params });
}

/**
 * Click su telefono / email / maps — eventi custom `gb_phone_click`, `gb_email_click`,
 * `gb_maps_click` (in GA4 non esiste un evento standard per questi contatti).
 *
 * @param kind     "phone" | "email" | "maps"
 * @param position dove si trova il link: "footer" | "legal" | ...
 */
export function trackContactClick(
  kind: "phone" | "email" | "maps",
  position: string,
  linkText?: string,
): void {
  trackEvent(`gb_${kind}_click`, {
    position,
    ...(linkText ? { link_text: linkText } : {}),
  });
}
