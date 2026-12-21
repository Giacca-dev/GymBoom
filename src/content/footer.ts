import type { FooterContent, NewsletterContent } from "./types";

export const newsletter: NewsletterContent = {
  title: "Iscriviti alla newsletter",
  description:
    "Allenamenti, consigli e novità dalla sala. Subito per te il 10% di sconto sul primo abbonamento.",
  emailLabel: "Il tuo indirizzo email",
  placeholder: "nome@email.it",
  buttonLabel: "Voglio lo sconto",
  privacyNote:
    "Iscrivendoti accetti l'informativa privacy. Niente spam, puoi annullare l'iscrizione in qualsiasi momento.",
  successMessage:
    "è dentro! Controlla la posta: il codice sconto del 10% è già in viaggio.",
};

export const footer: FooterContent = {
  claim:
    "La palestra di Milano per chi vuole risultati veri. Energia esplosiva, disciplina pulita.",
  contactsTitle: "Contatti",
  hoursTitle: "Orari",
  linksTitle: "Link utili",
  mapLabel: "Apri in Google Maps",
  copyright: "© 2026 GymBoom S.r.l. — P.IVA 01234567890",
  legalLinks: [
    { label: "Privacy", href: "/privacy" },
    { label: "Cookie", href: "/cookie" },
  ],
};
