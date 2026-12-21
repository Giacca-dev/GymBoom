import type { Stat, StatsContent } from "./types";
import { images } from "./images";

export const statsSection: StatsContent = {
  eyebrow: "I numeri",
  title: "Risultati che parlano",
  description: "Ogni giorno, migliaia di persone scelgono di allenarsi con noi.",
  backgroundImage: {
    src: images.statsBg,
    alt: "Sala pesi con manubri allineati sulle rastrelliere",
  },
};

export const stats: Stat[] = [
  { value: 6500, suffix: "+", label: "Iscritti attivi" },
  { value: 102, suffix: "h", label: "Di apertura a settimana" },
  { value: 250, suffix: "+", label: "Attrezzi e postazioni" },
  { value: 24, suffix: "", label: "Trainer certificati" },
];
