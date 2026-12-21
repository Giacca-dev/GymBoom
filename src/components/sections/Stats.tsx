import {
  CountUp,
  ParallaxImage,
  REVEAL_STAGGER,
  RevealDraw,
  RevealGroup,
  RevealItem,
  RevealText,
} from "@/components/ui/motion";
import { stats, statsSection } from "@/content/stats";

export function Stats() {
  return (
    <section
      id="numeri"
      data-nav="#chi-siamo"
      aria-labelledby="numeri-title"
      className="dark section-y relative isolate overflow-hidden bg-ink text-white"
    >
      <ParallaxImage src={statsSection.backgroundImage.src} className="opacity-25" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-b from-ink/80 via-ink/60 to-ink/90"
      />

      <div className="container-gb">
        <RevealGroup as="header" className="mx-auto max-w-2xl text-center">
          <RevealItem as="p" className="eyebrow">
            {statsSection.eyebrow}
          </RevealItem>
          <RevealText id="numeri-title" text={statsSection.title} className="text-display-lg mt-4" />
          {statsSection.description ? (
            <RevealItem as="p" className="mt-5 text-lg leading-relaxed text-muted-foreground">
              {statsSection.description}
            </RevealItem>
          ) : null}
        </RevealGroup>

        <RevealGroup
          as="dl"
          stagger={0.09}
          className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 md:mt-16 lg:grid-cols-4 lg:gap-8"
        >
          {stats.map((stat, index) => (
            <RevealItem
              key={stat.label}
              className="relative flex flex-col-reverse items-center gap-2 pt-6 text-center"
            >
              <dt className="text-sm font-medium tracking-wide text-muted-foreground uppercase">
                {stat.label}
              </dt>
              <dd className="text-display-lg text-boom">
                {/* Divisore che si disegna dal centro (dentro il dd: nel dl restano solo dt/dd). */}
                <RevealDraw from="center" duration={1} className="absolute inset-x-0 top-0 h-px bg-border" />
                <CountUp value={stat.value} suffix={stat.suffix} delay={0.1 + index * REVEAL_STAGGER} />
              </dd>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
