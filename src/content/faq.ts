import type { Faq, FaqContent } from "./types";

export const faqSection: FaqContent = {
  eyebrow: "Domande frequenti",
  title: "Hai dei dubbi? Risolviamoli",
  description:
    "Le risposte alle domande che ci fanno più spesso. Non trovi la tua? Scrivici, ti rispondiamo entro un giorno lavorativo.",
  cta: { label: "Scrivici", href: "#contatti" },
};

export const faqs: Faq[] = [
  {
    question: "Posso provare la palestra prima di iscrivermi?",
    answer:
      "Certo. Ti offriamo 7 giorni di prova gratuita con accesso a sala pesi e corsi, più una valutazione iniziale con un trainer. Ti basta presentarti in reception con un documento: nessun obbligo di iscrizione.",
  },
  {
    question: "Sono alle prime armi: è un problema?",
    answer:
      "Assolutamente no. Ogni programma è scalabile e i coach adattano carichi ed esercizi al tuo livello. Nelle prime settimane lavoriamo sulla tecnica di base, così cresci in sicurezza e senza infortuni.",
  },
  {
    question: "Posso disdire o sospendere l'abbonamento?",
    answer:
      "Sì. L'abbonamento annuale si può congelare fino a 60 giorni l'anno per viaggi, infortuni o impegni di lavoro. La disdetta si richiede con 30 giorni di preavviso, direttamente in reception o via email.",
  },
];
