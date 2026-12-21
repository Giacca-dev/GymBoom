import { Star } from "lucide-react";

import { cn } from "@/lib/utils";

/** "4,9" — una cifra decimale, formato italiano. */
export const ratingFormat = new Intl.NumberFormat("it-IT", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

/** "1.240" — separatore delle migliaia anche sotto le 10.000. */
export const countFormat = new Intl.NumberFormat("it-IT", { useGrouping: "always" });

type RatingStarsProps = {
  rating: number;
  max?: number;
  className?: string;
  /** Dimensione della singola stella, es. "size-4". */
  starClassName?: string;
  /** Colore delle stelle vuote (dipende dallo sfondo). */
  emptyClassName?: string;
};

/**
 * Stelle decorative (aria-hidden): il voto va sempre esposto anche come testo
 * (sr-only o visibile) dal componente che le usa. Supporta il riempimento
 * parziale (es. 4,9 → ultima stella al 90%).
 */
export function RatingStars({
  rating,
  max = 5,
  className,
  starClassName = "size-4",
  emptyClassName = "text-muted-foreground/40",
}: RatingStarsProps) {
  return (
    <span aria-hidden="true" className={cn("inline-flex items-center gap-0.5", className)}>
      {Array.from({ length: max }, (_, index) => {
        const fill = Math.max(0, Math.min(1, rating - index));
        return (
          <span key={index} className={cn("relative inline-block shrink-0", starClassName)}>
            <Star className={cn("absolute inset-0 size-full", emptyClassName)} strokeWidth={1.75} />
            {fill > 0 ? (
              <span
                className="absolute inset-y-0 left-0 overflow-hidden"
                style={{ width: `${fill * 100}%` }}
              >
                <Star
                  className={cn("max-w-none fill-boom text-boom", starClassName)}
                  strokeWidth={1.75}
                />
              </span>
            ) : null}
          </span>
        );
      })}
    </span>
  );
}
