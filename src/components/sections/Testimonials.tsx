import { RatingStars, countFormat, ratingFormat } from "@/components/sections/rating-stars";
import { TestimonialsCarousel } from "@/components/sections/TestimonialsCarousel";
import {
  CountUp,
  Reveal,
  RevealDraw,
  RevealGroup,
  RevealItem,
  RevealText,
} from "@/components/ui/motion";
import { ui } from "@/content/site";
import { testimonials, testimonialsSection } from "@/content/testimonials";

/**
 * Recensioni — sezione scura: valutazione media a sinistra (4/12),
 * carousel Embla a destra (8/12).
 */
export function Testimonials() {
  const average = ratingFormat.format(testimonialsSection.averageRating);

  return (
    <section
      id="recensioni"
      aria-labelledby="recensioni-title"
      className="dark section-y relative isolate scroll-mt-20 overflow-hidden bg-ink text-white"
    >
      <div className="container-gb grid gap-12 lg:grid-cols-12 lg:gap-16">
        <RevealGroup className="lg:col-span-4">
          <RevealItem as="p" className="eyebrow">
            {testimonialsSection.eyebrow}
          </RevealItem>
          <RevealText id="recensioni-title" text={testimonialsSection.title} className="text-display-lg mt-4" />
          {testimonialsSection.description ? (
            <RevealItem as="p" className="mt-6 text-lg leading-relaxed text-muted-foreground">
              {testimonialsSection.description}
            </RevealItem>
          ) : null}

          {/* Il voto medio conta fino a 4,9 mentre le stelle si riempiono. */}
          <RevealItem className="relative mt-10 pt-8">
            <RevealDraw className="absolute inset-x-0 top-0 h-px bg-white/10" />
            <p className="text-display-xl text-boom">
              <CountUp
                value={testimonialsSection.averageRating}
                decimals={1}
                delay={0.15}
                srLabel={`${average} ${ui.ratingOutOf}`}
              />
            </p>
            <RevealDraw delay={0.3} duration={1.2} className="mt-3 w-fit">
              <RatingStars
                rating={testimonialsSection.averageRating}
                starClassName="size-6"
                emptyClassName="text-white/25"
              />
            </RevealDraw>
            <p className="mt-3 font-semibold">
              {`${testimonialsSection.reviewsPrefix} ${countFormat.format(testimonialsSection.totalReviews)} ${ui.reviewsLabel}`}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">{testimonialsSection.ratingCaption}</p>
          </RevealItem>
        </RevealGroup>

        <Reveal delay={0.12} y={24} className="min-w-0 lg:col-span-8 lg:self-end">
          <TestimonialsCarousel
            testimonials={testimonials}
            labelledBy="recensioni-title"
            labels={{
              prevSlide: ui.prevSlide,
              nextSlide: ui.nextSlide,
              goToSlide: ui.goToSlide,
              ratingOutOf: ui.ratingOutOf,
            }}
          />
        </Reveal>
      </div>
    </section>
  );
}
