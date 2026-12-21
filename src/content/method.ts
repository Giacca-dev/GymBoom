import type { MethodContent, Step } from "./types";
import { images } from "./images";

export const methodSection: MethodContent = {
  eyebrow: "Il metodo GymBoom",
  title: "Impara ad amare il tuo corpo",
  description:
    "Tre passi semplici per trasformare la motivazione in abitudine. Il primo lo fai oggi, con una telefonata.",
  ctaCaption: "Chiamaci ora",
  backgroundImage: {
    src: images.methodBg,
    alt: "Schiena muscolosa di un atleta in bianco e nero",
  },
};

export const steps: Step[] = [
  {
    number: "01",
    title: "Parti da dove sei",
    description:
      "Nessun giudizio, solo un punto di partenza. Misuriamo forza, mobilità e obiettivi per capire da dove cominciare.",
  },
  {
    number: "02",
    title: "Allenati con costanza",
    description:
      "Un piano chiaro, sessioni brevi ma intense e un coach che ti tiene in carreggiata anche nei giorni no.",
  },
  {
    number: "03",
    title: "Supera i tuoi limiti",
    description:
      "Ogni traguardo raggiunto diventa il nuovo punto di partenza. Più forte, più sciolto, più sicuro di te.",
  },
];
