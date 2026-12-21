/*
 * Micro-interazioni condivise (classi Tailwind), per uniformare hover e press.
 *
 * Tailwind v4: `translate-*` e `scale-*` usano le proprietà CSS `translate` / `scale`
 * (non `transform`): per questo si transiziona `translate`/`scale` e il movimento è
 * applicato solo con `motion-safe:` (`motion-reduce:transform-none` non lo annullerebbe).
 */

/** Card: lift di 6px + ombra più profonda all'hover (0.3s, ease-boom). */
export const hoverLift =
  "transition-[translate,box-shadow,border-color] duration-300 ease-boom motion-safe:hover:-translate-y-1.5 hover:shadow-lift";

/** Bottoni/CTA: micro-scala alla pressione. */
export const pressable =
  "transition-[color,background-color,border-color,box-shadow,scale] duration-300 ease-boom motion-safe:active:scale-[0.97]";

/** CTA primarie azzurre: micro-scala + glow all'hover. */
export const pressableGlow = `${pressable} hover:shadow-glow`;
