import { useCallback, useSyncExternalStore } from "react";

/*
 * Scrollspy condiviso (menu desktop e mobile): restituisce l'href della voce di
 * menu che corrisponde alla sezione in lettura, oppure null nelle sezioni che non
 * sono nel menu (media, FAQ, recensioni…).
 *
 * Candidati, in ordine di documento: le sezioni di primo livello
 * (`main > section[id]`, `footer[id]`) più gli id puntati dal menu anche se
 * annidati (#abbonamenti, #orari). Una sezione dichiara a quale voce appartiene
 * con `data-nav`, es. `data-nav="#chi-siamo"` sulle sezioni Benefit e Numeri.
 * La sezione "in lettura" è l'ultima il cui bordo superiore ha superato il 35%
 * dell'altezza del viewport.
 */

const READING_LINE = 0.35;
/** Dopo un click sul menu, lo scroll è "finito" quando non arrivano eventi per questo tempo (ms). */
const SETTLE_MS = 160;
/** Se dopo un click la pagina non scorre affatto (già in posizione), sblocca comunque (ms). */
const PIN_TIMEOUT_MS = 1000;

type Listener = () => void;

const listeners = new Set<Listener>();
let hrefs: readonly string[] = [];
let active: string | null = null;
let frame = 0;
let pinned = false;
let pinTimer = 0;

function emit(next: string | null) {
  if (next === active) return;
  active = next;
  for (const listener of listeners) listener();
}

function measure() {
  frame = 0;
  if (pinned) return;
  const ids = hrefs.filter((href) => href.length > 1 && href.startsWith("#"));
  const selector = ["main > section[id]", "footer[id]", ...ids].join(", ");
  const line = window.innerHeight * READING_LINE;
  let next: string | null = null;
  for (const element of document.querySelectorAll<HTMLElement>(selector)) {
    if (element.getBoundingClientRect().top > line) break;
    const own = `#${element.id}`;
    next = element.dataset.nav ?? (hrefs.includes(own) ? own : null);
  }
  emit(next);
}

function release() {
  // La voce scelta resta evidenziata finché l'utente non torna a scorrere.
  pinned = false;
}

function schedule() {
  if (pinned) {
    window.clearTimeout(pinTimer);
    pinTimer = window.setTimeout(release, SETTLE_MS);
    return;
  }
  if (!frame) frame = window.requestAnimationFrame(measure);
}

function subscribe(listener: Listener) {
  listeners.add(listener);
  if (listeners.size === 1) {
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size > 0) return;
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    window.cancelAnimationFrame(frame);
    frame = 0;
  };
}

const getSnapshot = () => active;
const getServerSnapshot = () => null;

/** href della voce di menu attiva (o null), aggiornato durante lo scroll. */
export function useActiveSection(items: readonly string[]) {
  const subscribeToItems = useCallback(
    (listener: Listener) => {
      hrefs = items;
      return subscribe(listener);
    },
    [items],
  );
  return useSyncExternalStore(subscribeToItems, getSnapshot, getServerSnapshot);
}

/**
 * Al click su una voce: la evidenzia subito e ignora lo scroll animato che segue,
 * così la sottolineatura va dritta alla destinazione invece di attraversare tutte
 * le voci intermedie.
 */
export function pinActiveSection(href: string) {
  pinned = true;
  emit(href);
  window.clearTimeout(pinTimer);
  pinTimer = window.setTimeout(release, PIN_TIMEOUT_MS);
}
