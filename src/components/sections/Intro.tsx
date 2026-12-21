import Image from "next/image";
import { ArrowUpRightIcon, CheckIcon } from "lucide-react";
import { intro } from "@/content/intro";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { Spark } from "@/components/layout/Logo";
import {
  Reveal,
  RevealDraw,
  RevealGroup,
  RevealImage,
  RevealItem,
  RevealPop,
  RevealText,
  pressableGlow,
} from "@/components/ui/motion";
import { VideoModal } from "@/components/ui/video-modal";
import { cn } from "@/lib/utils";

export function Intro() {
  return (
    <section
      id="chi-siamo"
      aria-labelledby="chi-siamo-title"
      className="section-y overflow-hidden bg-chalk text-ink"
    >
      <div className="container-gb grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Immagine verticale: tendina diagonale, poi la scintilla si disegna e il badge "esplode". */}
        <Reveal effect="none" amount={0.3} className="relative mx-auto w-full max-w-md lg:max-w-none">
          <RevealImage
            inherit
            slant={40}
            className="relative aspect-[4/5] rounded-2xl bg-chalk-2 shadow-card"
          >
            <Image
              src={intro.image.src}
              alt={intro.image.alt}
              fill
              sizes="(min-width: 1280px) 568px, (min-width: 1024px) calc(50vw - 72px), (min-width: 640px) 448px, calc(100vw - 2.5rem)"
              className="object-cover"
            />
          </RevealImage>

          <RevealPop
            delay={0.55}
            className="absolute bottom-4 left-4 flex items-center gap-4 rounded-2xl bg-boom px-5 py-4 text-ink shadow-card sm:-bottom-6 sm:-left-6 sm:px-6 sm:py-5"
          >
            <p className="font-display text-5xl leading-none tabular-nums sm:text-6xl">
              {intro.badge.value}
            </p>
            <p className="max-w-[9rem] text-xs leading-snug font-semibold tracking-wide uppercase">
              {intro.badge.label}
            </p>
          </RevealPop>

          <RevealDraw
            from="bottom"
            delay={0.4}
            duration={0.5}
            className="absolute -top-5 right-6 h-16 w-8 sm:-right-3 lg:h-20 lg:w-10"
          >
            <Spark className="h-full w-full text-boom" />
          </RevealDraw>
        </Reveal>

        {/* Testo: ogni blocco entra quando lo si raggiunge, in cascata. */}
        <RevealGroup>
          <RevealItem as="p" className="eyebrow text-boom-ink">
            {intro.eyebrow}
          </RevealItem>
          <RevealText
            id="chi-siamo-title"
            text={intro.title}
            className="mt-5 text-display-lg wrap-break-word"
          />

          {intro.description ? (
            <RevealItem as="p" className="mt-6 text-lg leading-relaxed font-medium md:text-xl">
              {intro.description}
            </RevealItem>
          ) : null}

          <RevealItem className="mt-5 space-y-4 text-base leading-[1.65] text-muted-ink">
            {intro.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </RevealItem>

          <ul className="mt-8 grid gap-3">
            {intro.bullets.map((bullet) => (
              <RevealItem as="li" key={bullet} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-boom text-ink"
                >
                  <CheckIcon className="size-3.5" strokeWidth={3} />
                </span>
                <span className="font-medium">{bullet}</span>
              </RevealItem>
            ))}
          </ul>

          <RevealItem className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-8">
            <TrackedLink
              event="select_content"
              params={{ content_type: "cta", item_id: intro.link.label, position: "intro" }}
              href={intro.link.href}
              className={cn(
                "group inline-flex h-12 items-center gap-2 rounded-full bg-ink px-7 text-sm font-semibold text-white hover:bg-boom hover:text-ink",
                pressableGlow,
              )}
            >
              {intro.link.label}
              <ArrowUpRightIcon
                aria-hidden="true"
                className="size-4 transition-transform duration-300 ease-boom motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
              />
            </TrackedLink>
            <VideoModal
              variant="inline"
              videoId={intro.videoId}
              title={intro.videoTitle}
              label={intro.videoLabel}
            />
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  );
}
