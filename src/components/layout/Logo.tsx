import { cn } from "@/lib/utils";
import { site } from "@/content/site";

/**
 * Wordmark GymBoom disegnato da zero su una griglia 24px:
 * lettere geometriche a blocchi ("GYM" + "BOOM") e una scintilla
 * diagonale azzurra come marchio. Le lettere usano currentColor.
 */
const LETTERS = {
  G: "M0 0H16V5H5V19H11V14H8V10H16V24H0Z",
  Y: "M0 0H5V9H11V0H16V14H10.5V24H5.5V14H0Z",
  M: "M0 0H20V24H15V5H12.5V18H7.5V5H5V24H0Z",
  B: "M0 0H13L16 3V10L14 12L16 14V21L13 24H0Z M5 5V9.5H11V5Z M5 14.5V19H11V14.5Z",
  O: "M3 0H13L16 3V21L13 24H3L0 21V3Z M5 5V19H11V5Z",
} as const;

type Glyph = { char: keyof typeof LETTERS; x: number };

const GYM: Glyph[] = [
  { char: "G", x: 0 },
  { char: "Y", x: 19 },
  { char: "M", x: 38 },
];

const BOOM: Glyph[] = [
  { char: "B", x: 77 },
  { char: "O", x: 96 },
  { char: "O", x: 115 },
  { char: "M", x: 134 },
];

type LogoProps = { className?: string };

export function Logo({ className }: LogoProps) {
  return (
    <svg
      role="img"
      aria-label={site.name}
      viewBox="0 0 154 24"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-6 w-auto shrink-0 text-white", className)}
    >
      <g fill="currentColor" fillRule="evenodd">
        {GYM.map(({ char, x }) => (
          <path key={`gym-${x}`} d={LETTERS[char]} transform={`translate(${x} 0)`} />
        ))}
      </g>
      {/* Scintilla: slash diagonale + scheggia */}
      <g className="fill-boom">
        <path d="M68 0H75L66 24H59Z" />
        <path d="M72.4 15H74.9L71.5 24H69Z" />
      </g>
      <g fill="currentColor" fillRule="evenodd">
        {BOOM.map(({ char, x }) => (
          <path key={`boom-${x}`} d={LETTERS[char]} transform={`translate(${x} 0)`} />
        ))}
      </g>
    </svg>
  );
}

type SparkProps = { className?: string };

/** Scintilla "/" del brand, decorativa (aria-hidden). Colore: currentColor. */
export function Spark({ className }: SparkProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 12 24"
      className={cn("h-6 w-3 shrink-0 fill-current", className)}
    >
      <path d="M7 0H12L5 24H0Z" />
    </svg>
  );
}
