import type { Testimonial, TestimonialsContent } from "./types";
import { images } from "./images";

export const testimonialsSection: TestimonialsContent = {
  eyebrow: "Recensioni",
  title: "Lo dicono i nostri iscritti",
  description: "Storie vere di persone che hanno deciso di cambiare passo.",
  averageRating: 4.9,
  totalReviews: 1240,
  reviewsPrefix: "su",
  ratingCaption: "Valutazione media dei nostri iscritti",
};

export const testimonials: Testimonial[] = [
  {
    name: "Chiara Colombo",
    role: "Iscritta da 2 anni",
    quote:
      "Entravo in palestra solo per il tapis roulant. Oggi faccio stacchi con il doppio del mio peso e non mi sono mai sentita così sicura di me.",
    rating: 5,
    avatar: { src: images.avatar1, alt: "Ritratto di Chiara Colombo" },
  },
  {
    name: "Davide Moretti",
    role: "Iscritto da 1 anno",
    quote:
      "Lavoro tanto e ho poco tempo: gli orari lunghi e i corsi da 45 minuti mi hanno salvato. Meno 9 chili e la schiena finalmente non fa più male.",
    rating: 5,
    avatar: { src: images.avatar2, alt: "Ritratto di Davide Moretti" },
  },
  {
    name: "Elena Galli",
    role: "Iscritta da 3 anni",
    quote:
      "Le classi di CrossFit sono il mio appuntamento fisso. L'ambiente è carico ma accogliente, e i coach si ricordano di tutti per nome.",
    rating: 5,
    avatar: { src: images.avatar3, alt: "Ritratto di Elena Galli" },
  },
  {
    name: "Andrea Ricci",
    role: "Iscritto da 6 mesi",
    quote:
      "Ero scettico sulla meditazione, ora non salto una sessione. Il mix tra pesi e lavoro sulla mente mi ha cambiato il modo di affrontare la settimana.",
    rating: 4,
    avatar: { src: images.avatar4, alt: "Ritratto di Andrea Ricci" },
  },
];
