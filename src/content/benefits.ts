import type { Benefit, SectionHeading } from "./types";

export const benefitsSection: SectionHeading = {
  eyebrow: "Perché GymBoom",
  title: "Più di una palestra",
  description:
    "Tre motivi per cui chi entra da noi non torna più indietro.",
};

export const benefits: Benefit[] = [
  {
    icon: "dumbbell",
    title: "Attrezzatura top",
    description:
      "Rack olimpici, pedane, macchine isotoniche e un'area funzionale enorme. Mai più code per il tuo esercizio.",
    link: { label: "Vedi gli spazi", href: "#media" },
  },
  {
    icon: "users",
    title: "Coach sempre presenti",
    description:
      "In sala c'è sempre un trainer pronto a correggerti la tecnica, motivarti e alzare l'asticella quando serve.",
    link: { label: "Conosci il team", href: "#trainer" },
  },
  {
    icon: "timer",
    title: "Orari che ti seguono",
    description:
      "Apriamo all'alba e chiudiamo tardi, anche nel weekend. L'allenamento si adatta alla tua vita, non il contrario.",
    link: { label: "Controlla gli orari", href: "#orari" },
  },
];
