import type { IntroContent } from "./types";
import { images } from "./images";

export const intro: IntroContent = {
  eyebrow: "Chi siamo",
  title: "Un programma pensato per te",
  description:
    "Niente schede fotocopiate: partiamo da chi sei oggi per portarti dove vuoi arrivare.",
  paragraphs: [
    "GymBoom nasce da un'idea semplice: allenarsi deve essere intenso, ma mai casuale. Al primo incontro analizziamo postura, mobilità e obiettivi, poi costruiamo un percorso che cresce con te.",
    "Che tu voglia sollevare il tuo primo bilanciere, preparare una gara o ritrovare energia dopo una giornata in ufficio, qui trovi coach presenti, spazi curati e una community che non ti lascia mollare.",
  ],
  bullets: [
    "Valutazione iniziale gratuita con un trainer certificato",
    "Piano personalizzato aggiornato ogni 6 settimane",
    "Progressi misurati, non indovinati",
  ],
  badge: { value: "12+", label: "anni di esperienza" },
  image: {
    src: images.introCoach,
    alt: "Uomo che si allena tra i rack rossi della sala pesi",
  },
  link: { label: "Scopri il metodo", href: "#metodo" },
  videoLabel: "Guarda come funziona",
  videoId: "aqz-KE-bpKQ",
  videoTitle: "Come funziona il percorso GymBoom",
};
