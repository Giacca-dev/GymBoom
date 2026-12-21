import type { SectionHeading, Trainer } from "./types";
import { images } from "./images";

export const trainersSection: SectionHeading = {
  eyebrow: "Il team",
  title: "I nostri trainer",
  description:
    "Professionisti certificati, appassionati e sempre in sala. Il loro lavoro è farti arrivare dove non pensavi.",
};

export const trainers: Trainer[] = [
  {
    name: "Marco Rinaldi",
    specialty: "Forza e powerlifting",
    bio: "Ex atleta di powerlifting, da 10 anni insegna a sollevare pesante con tecnica impeccabile. Il suo motto: prima la forma, poi il carico.",
    image: {
      src: images.trainerMarco,
      alt: "Marco Rinaldi con le cuffie e i manubri in palestra",
    },
    rating: 4.9,
    reviews: 312,
    socials: [
      { platform: "instagram", label: "Instagram di Marco Rinaldi", href: "https://www.instagram.com/gymboom" },
      { platform: "facebook", label: "Facebook di Marco Rinaldi", href: "https://www.facebook.com/gymboom" },
      { platform: "youtube", label: "YouTube di Marco Rinaldi", href: "https://www.youtube.com/gymboom" },
    ],
  },
  {
    name: "Giulia Ferrante",
    specialty: "CrossFit e funzionale",
    bio: "Coach CrossFit Level 2 e preparatrice atletica. Trasforma ogni WOD in una sfida divertente e non lascia indietro nessuno.",
    image: {
      src: images.trainerGiulia,
      alt: "Giulia Ferrante con una corda sulle spalle in palestra",
    },
    rating: 5.0,
    reviews: 278,
    socials: [
      { platform: "instagram", label: "Instagram di Giulia Ferrante", href: "https://www.instagram.com/gymboom" },
      { platform: "facebook", label: "Facebook di Giulia Ferrante", href: "https://www.facebook.com/gymboom" },
      { platform: "youtube", label: "YouTube di Giulia Ferrante", href: "https://www.youtube.com/gymboom" },
    ],
  },
  {
    name: "Luca Bernardi",
    specialty: "Ipertrofia e ricomposizione",
    bio: "Laureato in scienze motorie, unisce allenamento e alimentazione per costruire fisici solidi e duraturi. Paziente, preciso, instancabile.",
    image: {
      src: images.trainerLuca,
      alt: "Luca Bernardi mentre esegue un curl con il manubrio",
    },
    rating: 4.8,
    reviews: 195,
    socials: [
      { platform: "instagram", label: "Instagram di Luca Bernardi", href: "https://www.instagram.com/gymboom" },
      { platform: "facebook", label: "Facebook di Luca Bernardi", href: "https://www.facebook.com/gymboom" },
      { platform: "youtube", label: "YouTube di Luca Bernardi", href: "https://www.youtube.com/gymboom" },
    ],
  },
];
