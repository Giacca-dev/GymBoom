import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { PromoMarquee } from "@/components/sections/PromoMarquee";
import { Intro } from "@/components/sections/Intro";
import { Benefits } from "@/components/sections/Benefits";
import { Stats } from "@/components/sections/Stats";
import { Programs } from "@/components/sections/Programs";
import { Media } from "@/components/sections/Media";
import { Faq } from "@/components/sections/Faq";
import { Method } from "@/components/sections/Method";
import { Trainers } from "@/components/sections/Trainers";
import { Testimonials } from "@/components/sections/Testimonials";

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenuto" tabIndex={-1} className="flex-1 overflow-x-clip outline-none">
        <Hero />
        <PromoMarquee />
        <Intro />
        <Benefits />
        <Stats />
        <Programs />
        <Media />
        <Faq />
        <Method />
        <Trainers />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
