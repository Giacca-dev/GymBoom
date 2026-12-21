import type { Program, ProgramsContent } from "./types";
import { images } from "./images";

export const programsSection: ProgramsContent = {
  eyebrow: "Corsi e abbonamenti",
  title: "Scegli la tua sfida",
  description:
    "Cinque percorsi, un solo obiettivo: farti stare meglio di ieri. Con l'abbonamento annuale risparmi il 20% e blocchi il prezzo per 12 mesi.",
  planLabel: "Abbonamento annuale",
  perYear: "/anno",
  saveBadge: "Risparmia 20%",
  includedLabel: "Cosa include",
  originalPriceLabel: "invece di",
  cta: { label: "Inizia oggi", href: "#contatti" },
};

export const programs: Program[] = [
  {
    id: "forza",
    name: "Forza",
    tagline: "Diventa più forte, ogni settimana",
    description:
      "Squat, stacchi e panca con progressioni misurate. Costruisci muscoli e potenza con una tecnica pulita e sicura.",
    image: {
      src: images.programForza,
      alt: "Primo piano di un bilanciere carico di dischi",
    },
    features: [
      "Accesso illimitato alla sala pesi",
      "Scheda di forza aggiornata ogni 6 settimane",
      "2 sessioni di tecnica con coach al mese",
      "Test dei massimali ogni trimestre",
    ],
    price: 480,
    originalPrice: 600,
  },
  {
    id: "crossfit",
    name: "CrossFit",
    tagline: "Intensità che crea dipendenza",
    description:
      "WOD sempre diversi tra sollevamenti, ginnastica e condizionamento. Lavori in gruppo, ti superi da solo.",
    image: {
      src: images.programCrossfit,
      alt: "Donna che spinge il bilanciere sopra la testa durante un allenamento",
    },
    features: [
      "Classi guidate tutti i giorni",
      "Box attrezzato con rig e pedane",
      "Programmazione scalabile per ogni livello",
      "Accesso agli eventi e alle sfide interne",
    ],
    price: 560,
    originalPrice: 700,
  },
  {
    id: "equilibrio",
    name: "Equilibrio",
    tagline: "Controllo, mobilità, stabilità",
    description:
      "Pilates, yoga dinamico e lavoro sul core per un corpo più mobile e una postura che non ti tradisce.",
    image: {
      src: images.programEquilibrio,
      alt: "Donna in posizione di equilibrio su un tappetino",
    },
    features: [
      "Lezioni di pilates e yoga dinamico",
      "Sessioni dedicate a core e postura",
      "Valutazione della mobilità all'ingresso",
      "Accesso alla sala corsi in orario libero",
    ],
    price: 400,
    originalPrice: 500,
  },
  {
    id: "cardio",
    name: "Cardio",
    tagline: "Più fiato, più energia",
    description:
      "Corsa, spinning e circuiti HIIT per migliorare resistenza e cuore. Bruci tanto, recuperi meglio.",
    image: {
      src: images.programCardio,
      alt: "Gruppo di corridori in controluce",
    },
    features: [
      "Area cardio con tapis roulant e bike",
      "Classi di spinning e HIIT",
      "Monitoraggio della frequenza cardiaca",
      "Uscite di running di gruppo nel weekend",
    ],
    price: 440,
    originalPrice: 550,
  },
  {
    id: "meditazione",
    name: "Meditazione",
    tagline: "Allena anche la mente",
    description:
      "Respirazione, rilassamento guidato e mindfulness per staccare dal rumore e tornare lucido e concentrato.",
    image: {
      src: images.programMeditazione,
      alt: "Persona seduta in meditazione al tramonto",
    },
    features: [
      "Sessioni guidate di respirazione",
      "Mindfulness per gestire lo stress",
      "Sala silenziosa dedicata",
      "Percorsi audio da seguire a casa",
    ],
    price: 360,
    originalPrice: 450,
  },
];
