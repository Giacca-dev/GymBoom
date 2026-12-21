/** Token di motion condivisi (vedi docs/design-spec.md §4). Modulo neutro: usabile da Server e Client. */

/** Curva "ease-boom" per gli arrivi (stessa di `--ease-boom` in globals.css): parte decisa e decelera. */
export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;
/** Curva per le uscite (stessa di `--ease-exit`): accelera mentre l'elemento sparisce. */
export const EXIT_EASE = [0.4, 0, 1, 1] as const;

/** Ingresso standard di blocchi, testi e card (s). */
export const REVEAL_DURATION = 0.6;
/** Spostamento verticale dell'ingresso standard (px). */
export const REVEAL_Y = 16;
/** Intervallo fra elementi che entrano insieme nel viewport (s). */
export const REVEAL_STAGGER = 0.07;

/** Titoli display: ogni parola sale dalla propria maschera (s). */
export const TEXT_DURATION = 0.85;
/** Intervallo fra le parole di un titolo (s). */
export const TEXT_STAGGER = 0.045;

/** Immagini: tendina diagonale inclinata come la scintilla "/" del logo (s). */
export const WIPE_DURATION = 1.1;
/** Linee che si disegnano: divisori, timeline, stelle (s). */
export const DRAW_DURATION = 0.9;

/** Durata del conteggio di CountUp (s). */
export const COUNT_UP_DURATION = 1.6;
