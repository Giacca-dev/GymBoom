import type { MediaContent } from "./types";
import { images } from "./images";

export const media: MediaContent = {
  eyebrow: "Dentro GymBoom",
  title: "Entra nel ritmo",
  description:
    "Spazi luminosi, attrezzi curati e un'energia che senti appena varchi la porta.",
  images: [
    {
      src: images.mediaGym,
      alt: "Sala attrezzi luminosa con macchine e pesi",
    },
    {
      src: images.mediaLift,
      alt: "Donna con il bilanciere appoggiato sulle spalle, in bianco e nero",
    },
  ],
  playLabel: "Guarda il video",
  captions: [
    {
      icon: "flame",
      title: "Classi ad alta energia",
      text: "Oltre 60 lezioni a settimana tra forza, cardio e funzionale.",
    },
    {
      icon: "heart-pulse",
      title: "Benessere a 360°",
      text: "Allenamento, recupero e mente lavorano insieme.",
    },
    {
      icon: "trophy",
      title: "Obiettivi raggiunti",
      text: "Traguardi chiari e un coach che li festeggia con te.",
    },
  ],
};
