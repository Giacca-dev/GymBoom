import Image from "next/image";

import {
  RevealGroup,
  RevealImage,
  RevealItem,
  RevealPop,
  RevealText,
} from "@/components/ui/motion";
import { VideoModal } from "@/components/ui/video-modal";
import { intro } from "@/content/intro";
import { media } from "@/content/media";

import { benefitIcons } from "./benefit-icons";

export function Media() {
  const [mainImage, sideImage] = media.images;

  return (
    <section
      id="media"
      aria-labelledby="media-title"
      className="dark section-y bg-ink text-white"
    >
      <div className="container-gb">
        <RevealGroup as="header" className="mx-auto max-w-2xl text-center">
          <RevealItem as="p" className="eyebrow">
            {media.eyebrow}
          </RevealItem>
          <RevealText id="media-title" text={media.title} className="text-display-lg mt-4" />
          {media.description ? (
            <RevealItem as="p" className="mt-5 text-lg leading-relaxed text-muted-foreground">
              {media.description}
            </RevealItem>
          ) : null}
        </RevealGroup>

        {/* Le due foto entrano con la tendina diagonale, una dopo l'altra; poi compare il play. */}
        <RevealGroup stagger={0.15} className="mt-12 grid gap-5 md:mt-16 lg:grid-cols-12 lg:gap-6">
          <RevealItem
            effect="none"
            className="relative aspect-4/3 lg:col-span-7 lg:aspect-auto"
          >
            <RevealImage inherit className="absolute inset-0 rounded-2xl bg-ink-2">
              <Image
                src={mainImage.src}
                alt={mainImage.alt}
                fill
                sizes="(min-width: 1280px) 740px, (min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink/60 via-ink/20 to-ink/10"
              />
            </RevealImage>
            <div className="absolute inset-0 grid place-items-center p-4">
              <RevealPop delay={0.6}>
                <VideoModal
                  videoId={intro.videoId}
                  title={intro.videoTitle}
                  label={media.playLabel}
                  variant="overlay"
                />
              </RevealPop>
            </div>
          </RevealItem>

          <RevealItem
            effect="none"
            className="relative aspect-4/5 sm:aspect-16/10 lg:col-span-5 lg:aspect-4/5"
          >
            <RevealImage inherit slant={40} className="absolute inset-0 rounded-2xl bg-ink-2">
              <Image
                src={sideImage.src}
                alt={sideImage.alt}
                fill
                sizes="(min-width: 1280px) 520px, (min-width: 1024px) 42vw, 100vw"
                className="object-cover"
              />
            </RevealImage>
          </RevealItem>
        </RevealGroup>

        <RevealGroup
          as="ul"
          className="mt-12 grid gap-8 md:mt-16 md:grid-cols-3 md:gap-6 lg:gap-10"
        >
          {media.captions.map((caption) => {
            const Icon = benefitIcons[caption.icon];
            return (
              <RevealItem as="li" key={caption.title} className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="grid size-12 shrink-0 place-items-center rounded-xl border border-border bg-ink-2 text-boom"
                >
                  <Icon className="size-6" />
                </span>
                <div>
                  <h3 className="text-display-md">{caption.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">
                    {caption.text}
                  </p>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
