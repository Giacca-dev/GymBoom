import Image from "next/image";

import { TrackedLink } from "@/components/analytics/TrackedLink";
import { RatingStars, countFormat, ratingFormat } from "@/components/sections/rating-stars";
import { socialIcons } from "@/components/sections/social-icons";
import {
  RevealDraw,
  RevealGroup,
  RevealImage,
  RevealItem,
  RevealText,
  Tilt,
  hoverLift,
  pressable,
} from "@/components/ui/motion";
import { ui } from "@/content/site";
import { trainers, trainersSection } from "@/content/trainers";
import { cn } from "@/lib/utils";

/**
 * Trainer — sezione chiara con 3 card. Foto 3:4 con zoom all'hover e social
 * in overlay: sempre visibili su touch, rivelati all'hover/focus su puntatori fini.
 */
export function Trainers() {
  return (
    <section
      id="trainer"
      aria-labelledby="trainer-title"
      className="section-y scroll-mt-20 bg-chalk text-ink"
    >
      <div className="container-gb">
        <RevealGroup as="header" className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-7">
            <RevealItem as="p" className="eyebrow text-boom-ink">
              {trainersSection.eyebrow}
            </RevealItem>
            <RevealText id="trainer-title" text={trainersSection.title} className="text-display-lg mt-4" />
          </div>
          {trainersSection.description ? (
            <RevealItem as="p" className="text-lg leading-relaxed text-muted-ink lg:col-span-5">
              {trainersSection.description}
            </RevealItem>
          ) : null}
        </RevealGroup>

        <RevealGroup as="ul" stagger={0.12} className="mt-12 grid gap-8 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {trainers.map((trainer) => (
            <RevealItem as="li" key={trainer.name} y={28}>
              {/* La card si inclina verso il puntatore con un riflesso di luce sulla foto. */}
              <Tilt max={6} className={cn("group h-full rounded-2xl shadow-card", hoverLift)}>
                <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-white">
                  {/* La card sale, la foto entra con la tendina diagonale. */}
                  <RevealImage inherit slant={40} className="relative aspect-3/4 bg-chalk-2">
                    <Image
                      src={trainer.image.src}
                      alt={trainer.image.alt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-[scale] duration-700 ease-boom motion-safe:group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-ink/80 to-transparent"
                    />
                    <ul
                      className="absolute inset-x-0 bottom-0 flex justify-center gap-3 p-5 transition-[opacity] duration-300 ease-boom pointer-fine:opacity-0 pointer-fine:group-focus-within:opacity-100 pointer-fine:group-hover:opacity-100"
                    >
                      {trainer.socials.map((social, index) => {
                        const Icon = socialIcons[social.platform];
                        return (
                          <li
                            key={social.platform}
                            // Su puntatori fini le icone arrivano in cascata (30ms l'una).
                            className="transition-[translate] duration-300 ease-boom pointer-fine:motion-safe:translate-y-2 pointer-fine:group-focus-within:translate-y-0 pointer-fine:group-hover:translate-y-0"
                            style={{ transitionDelay: `${index * 30}ms` }}
                          >
                            <TrackedLink
                              event="select_content"
                              params={{
                                content_type: "social",
                                item_id: social.platform,
                                position: `trainer_${trainer.name}`,
                              }}
                              href={social.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={social.label}
                              className={cn(
                                "flex size-11 items-center justify-center rounded-full bg-white text-ink hover:bg-boom focus-visible:bg-boom",
                                pressable,
                              )}
                            >
                              <Icon className="size-5" />
                            </TrackedLink>
                          </li>
                        );
                      })}
                    </ul>
                  </RevealImage>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <p className="eyebrow text-boom-ink">{trainer.specialty}</p>
                    <h3 className="text-display-md mt-3">{trainer.name}</h3>
                    <p className="mt-3 leading-relaxed text-muted-ink">{trainer.bio}</p>
                    <div className="mt-auto flex flex-wrap items-center gap-x-2 gap-y-1 pt-6 text-sm">
                      {/* Le stelle si riempiono da sinistra quando la card entra. */}
                      <RevealDraw delay={0.45} duration={1} className="w-fit">
                        <RatingStars rating={trainer.rating} emptyClassName="text-chalk-2" />
                      </RevealDraw>
                      <span className="sr-only">
                        {`${ratingFormat.format(trainer.rating)} ${ui.ratingOutOf}`}
                      </span>
                      <span aria-hidden="true" className="font-semibold tabular-nums">
                        {ratingFormat.format(trainer.rating)}
                      </span>
                      <span className="text-muted-ink">
                        {`(${countFormat.format(trainer.reviews)} ${ui.reviewsLabel})`}
                      </span>
                    </div>
                  </div>
                </article>
              </Tilt>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
