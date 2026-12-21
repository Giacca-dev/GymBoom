import type { HeroSlide } from "./types";
import { images } from "./images";

export const heroSlides: HeroSlide[] = [
  {
    id: "forza",
    eyebrow: "Allenamento di forza",
    title: "Spingi",
    highlight: "oltre",
    description:
      "Bilancieri, rack e coach al tuo fianco: ogni ripetizione conta, ogni settimana sei più forte di prima.",
    image: {
      src: images.heroDeadlift,
      alt: "Atleta che esegue uno stacco da terra con il bilanciere su sfondo nero",
    },
    primaryCta: { label: "Inizia gratis", href: "#abbonamenti" },
    secondaryCta: { label: "Scopri i corsi", href: "#corsi" },
  },
  {
    id: "energia",
    eyebrow: "Allenamento funzionale",
    title: "Accendi",
    highlight: "l'energia",
    description:
      "Circuiti ad alta intensità che bruciano, sfidano e caricano. Esci dalla sala con più fiato e più grinta.",
    image: {
      src: images.heroRopes,
      alt: "Donna che si allena con le battle rope in uno spazio industriale",
    },
    primaryCta: { label: "Inizia gratis", href: "#abbonamenti" },
    secondaryCta: { label: "Scopri i corsi", href: "#corsi" },
  },
  {
    id: "potenza",
    eyebrow: "Il tuo momento è adesso",
    title: "Libera",
    highlight: "il boom",
    description:
      "Smetti di rimandare. Un piano su misura, una community che spinge e risultati che vedi allo specchio.",
    image: {
      src: images.heroPower,
      alt: "Uomo a braccia aperte al centro di una palestra in penombra",
    },
    primaryCta: { label: "Inizia gratis", href: "#abbonamenti" },
    secondaryCta: { label: "Scopri i corsi", href: "#corsi" },
  },
];
