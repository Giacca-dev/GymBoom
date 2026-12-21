import { heroSlides } from "@/content/hero";
import { ui } from "@/content/site";
import { HeroSlider } from "./HeroSlider";

export function Hero() {
  return (
    <section id="home" className="dark relative isolate overflow-hidden bg-ink text-white">
      <HeroSlider
        slides={heroSlides}
        labels={{
          prevSlide: ui.prevSlide,
          nextSlide: ui.nextSlide,
          goToSlide: ui.goToSlide,
          slideOf: ui.slideOf,
          pauseSlider: ui.pauseSlider,
          playSlider: ui.playSlider,
        }}
      />
    </section>
  );
}
