import type { CookieBannerContent, CookieSettingsContent } from "./types";

export const cookieBanner: CookieBannerContent = {
  title: "La tua privacy, le tue regole.",
  description:
    "Usiamo cookie tecnici per far funzionare il sito e, con il tuo consenso, cookie di analisi e marketing per migliorare la tua esperienza. Puoi accettare tutti, rifiutarli o scegliere nel dettaglio.",
  acceptAllLabel: "Accetta tutti",
  rejectAllLabel: "Rifiuta",
  manageLabel: "Gestisci preferenze",
  policyLinkLabel: "Cookie policy",
  policyLinkHref: "/cookie",
};

export const cookieSettings: CookieSettingsContent = {
  title: "Gestisci le preferenze cookie",
  description:
    "Scegli quali cookie autorizzare. Puoi modificare la tua scelta in qualsiasi momento dal link in fondo a ogni pagina.",
  saveLabel: "Salva preferenze",
  cancelLabel: "Annulla",
  categories: [
    {
      id: "necessary",
      title: "strettamente necessari",
      description:
        "Indispensabili per il funzionamento del sito (es. memoria della tua scelta sui cookie). Non possono essere disattivati.",
      locked: true,
    },
    {
      id: "analytics",
      title: "Analisi e statistiche",
      description:
        "Ci aiutano a capire come viene usato il sito (es. Google Analytics 4) in forma aggregata, per migliorare contenuti ed esperienza.",
      locked: false,
    },
    {
      id: "marketing",
      title: "Marketing e profilazione",
      description:
        "Utilizzati per mostrarti annunci pertinenti e misurarne l'efficacia (es. Google Ads). Richiedono il tuo consenso esplicito.",
      locked: false,
    },
  ],
};
