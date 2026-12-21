import type { LegalPageContent, LegalUi } from "./types";
import { site } from "./site";

const titolare = `GymBoom S.r.l., ${site.address.street}, ${site.address.zip} ${site.address.city} (${site.address.province}), P.IVA 01234567890`;

export const legalUi: LegalUi = {
  backHome: { label: "Torna al sito", href: "/" },
  tocTitle: "In questa pagina",
  tocLabel: "Indice del documento",
  updatedLabel: "Ultimo aggiornamento:",
  contactTitle: "Hai domande sui tuoi dati?",
  contactText: `Scrivici a ${site.email} oppure chiamaci al ${site.phone}: ti rispondiamo entro 30 giorni, come previsto dal GDPR.`,
  legalNavLabel: "Documenti legali",
  newTabLabel: "(si apre in una nuova scheda)",
};

export const privacyPage: LegalPageContent = {
  path: "/privacy",
  eyebrow: "Informativa privacy",
  title: "Privacy policy",
  metaTitle: "Privacy policy — GymBoom",
  metaDescription:
    "Come GymBoom tratta i dati personali di chi visita il sito, chiede informazioni o si iscrive alla newsletter, ai sensi del Regolamento UE 2016/679 (GDPR).",
  updatedAt: "21 dicembre 2026",
  intro:
    "Questa informativa spiega quali dati personali raccogliamo attraverso il sito, perché lo facciamo, per quanto tempo li conserviamo e quali diritti puoi esercitare. È resa ai sensi degli articoli 13 e 14 del Regolamento UE 2016/679 (GDPR) e del D.Lgs. 196/2003 (Codice Privacy).",
  sections: [
    {
      id: "titolare",
      title: "Titolare del trattamento",
      blocks: [
        { type: "p", text: `Il titolare del trattamento è ${titolare}.` },
        {
          type: "p",
          text: `Per qualsiasi richiesta relativa ai tuoi dati puoi scrivere a ${site.email} o telefonare al ${site.phone}.`,
        },
      ],
    },
    {
      id: "dati",
      title: "Quali dati raccogliamo",
      blocks: [
        {
          type: "list",
          items: [
            "Dati di navigazione: indirizzo IP, tipo di browser, pagine visitate, data e ora della richiesta. Sono raccolti in automatico dai sistemi che fanno funzionare il sito e servono solo a garantirne la sicurezza e il corretto funzionamento.",
            "Dati che ci fornisci tu: l'indirizzo email quando ti iscrivi alla newsletter; nome, email e telefono quando ci contatti per informazioni, per la prova gratuita o per un abbonamento.",
            "Dati raccolti in sede: per iscriverti in palestra ti chiederemo anche dati anagrafici e un certificato medico per attività sportiva non agonistica. Quel trattamento è descritto nell'informativa che ricevi al momento dell'iscrizione.",
          ],
        },
        {
          type: "p",
          text: "Non raccogliamo dati sanitari attraverso il sito e ti chiediamo di non inviarceli via email.",
        },
      ],
    },
    {
      id: "finalita",
      title: "Perché li trattiamo e su quale base giuridica",
      blocks: [
        {
          type: "table",
          caption: "Finalità del trattamento e relative basi giuridiche",
          headers: ["Finalità", "Base giuridica (art. 6 GDPR)"],
          rows: [
            [
              "Rispondere alle tue richieste di informazioni, prova gratuita o preventivo",
              "Misure precontrattuali richieste da te (lett. b)",
            ],
            ["Gestire l'abbonamento e i pagamenti", "Esecuzione del contratto (lett. b)"],
            ["Inviarti la newsletter con novità, consigli e promozioni", "Il tuo consenso (lett. a), revocabile in ogni momento"],
            ["Adempiere a obblighi fiscali e contabili", "Obbligo di legge (lett. c)"],
            ["Proteggere il sito da abusi e attacchi informatici", "Legittimo interesse del titolare (lett. f)"],
          ],
        },
        {
          type: "p",
          text: "Fornire i dati per rispondere a una richiesta o per l'abbonamento è necessario: senza, non possiamo darti seguito. L'iscrizione alla newsletter invece è del tutto facoltativa.",
        },
      ],
    },
    {
      id: "conservazione",
      title: "Per quanto tempo li conserviamo",
      blocks: [
        {
          type: "list",
          items: [
            "Richieste di informazioni: 12 mesi dall'ultimo contatto, se non diventi nostro iscritto.",
            "Newsletter: finché non annulli l'iscrizione, con il link presente in ogni email o scrivendoci.",
            "Dati contrattuali e fiscali: 10 anni dalla fine del rapporto, come richiesto dalla normativa civilistica e fiscale.",
            "Dati di navigazione: al massimo 30 giorni, salvo necessità di accertare reati informatici.",
          ],
        },
      ],
    },
    {
      id: "destinatari",
      title: "Chi può accedere ai dati",
      blocks: [
        {
          type: "p",
          text: "I dati sono trattati dal personale GymBoom autorizzato e da fornitori che ci aiutano a erogare il servizio, nominati responsabili del trattamento ai sensi dell'art. 28 GDPR:",
        },
        {
          type: "list",
          items: [
            "fornitore di hosting e infrastruttura del sito;",
            "Google Ireland Ltd., per gli strumenti di analisi gestiti tramite Google Tag Manager;",
            "piattaforma di invio della newsletter;",
            "gestionale per iscrizioni, presenze e pagamenti;",
            "commercialista e consulenti per gli adempimenti di legge.",
          ],
        },
        {
          type: "p",
          text: "Non vendiamo né cediamo i tuoi dati a terzi per finalità di marketing.",
        },
      ],
    },
    {
      id: "trasferimenti",
      title: "Trasferimenti fuori dall'Unione Europea",
      blocks: [
        {
          type: "p",
          text: "Di norma i dati sono conservati su server situati nell'Unione Europea. Se un fornitore li tratta al di fuori dello Spazio Economico Europeo, il trasferimento avviene solo verso Paesi con una decisione di adeguatezza della Commissione Europea (come il Data Privacy Framework UE–USA) o con clausole contrattuali standard.",
        },
      ],
    },
    {
      id: "diritti",
      title: "I tuoi diritti",
      blocks: [
        { type: "p", text: "In qualsiasi momento puoi chiederci di:" },
        {
          type: "list",
          items: [
            "accedere ai tuoi dati e riceverne una copia (art. 15);",
            "correggerli o aggiornarli (art. 16);",
            "cancellarli, quando non siamo più tenuti a conservarli (art. 17);",
            "limitarne il trattamento (art. 18);",
            "riceverli in un formato leggibile da dispositivo o trasferirli a un altro titolare (art. 20);",
            "opporti al trattamento basato sul legittimo interesse (art. 21);",
            "revocare il consenso alla newsletter, senza conseguenze sui trattamenti già effettuati.",
          ],
        },
        {
          type: "p",
          text: "Se ritieni che il trattamento violi la normativa, puoi presentare reclamo al Garante per la protezione dei dati personali.",
        },
        {
          type: "links",
          items: [{ label: "Sito del Garante privacy", href: "https://www.garanteprivacy.it" }],
        },
      ],
    },
    {
      id: "cookie",
      title: "Cookie",
      blocks: [
        {
          type: "p",
          text: "Questo sito usa Google Tag Manager (Google Ireland Ltd.) per gestire gli strumenti di analisi del traffico e misurazione. Quali cookie vengano installati dipende dagli strumenti attivati: quelli non tecnici richiedono il tuo consenso. Trovi tutti i dettagli nella cookie policy.",
        },
        { type: "links", items: [{ label: "Leggi la cookie policy", href: "/cookie" }] },
      ],
    },
    {
      id: "modifiche",
      title: "Modifiche a questa informativa",
      blocks: [
        {
          type: "p",
          text: "Potremmo aggiornare questa informativa per adeguarla a cambiamenti normativi o dei nostri servizi. La data dell'ultimo aggiornamento è sempre indicata in cima alla pagina.",
        },
      ],
    },
  ],
};

export const cookiePage: LegalPageContent = {
  path: "/cookie",
  eyebrow: "Cookie policy",
  title: "Cookie policy",
  metaTitle: "Cookie policy — GymBoom",
  metaDescription:
    "Quali cookie e strumenti di tracciamento usa il sito GymBoom: strumenti di analisi gestiti tramite Google Tag Manager e contenuti di terze parti caricati solo su tua richiesta.",
  updatedAt: "21 dicembre 2026",
  intro:
    "In breve: il sito GymBoom usa Google Tag Manager (Google Ireland Ltd.) per gestire gli strumenti di analisi del traffico e misurazione. Quali cookie vengano salvati nel tuo browser dipende dagli strumenti attivati nel contenitore: quelli non tecnici (analisi, marketing) possono essere attivati solo dopo il tuo consenso. Qui sotto trovi i dettagli, compreso cosa succede quando guardi un video.",
  sections: [
    {
      id: "cosa-sono",
      title: "Cosa sono i cookie",
      blocks: [
        {
          type: "p",
          text: "I cookie sono piccoli file di testo che un sito salva nel tuo browser per ricordare informazioni sulla visita. Tecnologie simili, come il local storage, funzionano in modo analogo. Le regole che seguiamo sono quelle dell'art. 122 del Codice Privacy e delle Linee guida del Garante del 10 giugno 2021.",
        },
      ],
    },
    {
      id: "cookie-usati",
      title: "Cookie e tecnologie usati da questo sito",
      blocks: [
        {
          type: "table",
          caption: "Cookie e strumenti di terze parti presenti sul sito",
          headers: ["Tipo", "Fornitore", "A cosa serve", "Quando", "Consenso"],
          rows: [
            [
              "Tecnici",
              "GymBoom",
              "Far funzionare il sito e proteggerlo da abusi. Oggi il sito non ne installa nessuno durante la normale navigazione.",
              "—",
              "Non richiesto",
            ],
            [
              "Analisi e misurazione",
              "Google Tag Manager (Google Ireland Ltd.)",
              "Contenitore che gestisce gli strumenti di analisi del traffico e misurazione configurati da GymBoom (es. statistiche sulle pagine visitate).",
              "Attivo su tutto il sito; i cookie non tecnici solo dopo il consenso",
              "Richiesto per gli strumenti non tecnici",
            ],
            [
              "Contenuti incorporati",
              "YouTube (Google Ireland Ltd.)",
              "Riprodurre il video di presentazione, in modalità privacy avanzata (youtube-nocookie.com).",
              "Solo dopo che premi play",
              "Lo esprimi avviando il video",
            ],
          ],
        },
      ],
    },
    {
      id: "terze-parti",
      title: "Contenuti di terze parti",
      blocks: [
        {
          type: "list",
          items: [
            "Analisi: tramite Google Tag Manager possono essere caricati strumenti di misurazione del traffico. Gli strumenti che installano cookie non tecnici vengono attivati solo dopo il tuo consenso e trattano i dati secondo la propria informativa.",
            "Video: il player YouTube non viene caricato all'apertura della pagina, ma solo quando premi il pulsante play. Da quel momento Google può salvare dati nel tuo browser secondo la propria informativa.",
            "Mappa: il link \"Apri in Google Maps\" porta a Google Maps in una nuova scheda. Sul nostro sito non c'è alcuna mappa incorporata.",
            "Social: le icone di Instagram, Facebook e YouTube sono semplici link. Non usiamo plugin social che trasmettono dati prima del click.",
            "Font e immagini: sono serviti direttamente dal nostro server, senza richieste dal tuo browser a servizi esterni come Google Fonts.",
          ],
        },
        {
          type: "links",
          items: [{ label: "Informativa privacy di Google", href: "https://policies.google.com/privacy?hl=it" }],
        },
      ],
    },
    {
      id: "gestire",
      title: "Come gestire o cancellare i cookie",
      blocks: [
        {
          type: "p",
          text: "Puoi vedere, bloccare o cancellare i cookie in qualsiasi momento dalle impostazioni del tuo browser:",
        },
        {
          type: "links",
          items: [
            { label: "Google Chrome", href: "https://support.google.com/chrome/answer/95647?hl=it" },
            {
              label: "Mozilla Firefox",
              href: "https://support.mozilla.org/it/kb/protezione-antitracciamento-avanzata-firefox-desktop",
            },
            { label: "Apple Safari", href: "https://support.apple.com/it-it/guide/safari/sfri11471/mac" },
            {
              label: "Microsoft Edge",
              href: "https://support.microsoft.com/it-it/microsoft-edge/eliminare-i-cookie-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09",
            },
          ],
        },
      ],
    },
    {
      id: "aggiornamenti",
      title: "Aggiornamenti",
      blocks: [
        {
          type: "p",
          text: "Se aggiungeremo altri strumenti di analisi o marketing dal contenitore di Google Tag Manager, aggiorneremo questa pagina e li attiveremo solo dopo averti chiesto il consenso.",
        },
        { type: "links", items: [{ label: "Leggi anche la privacy policy", href: "/privacy" }] },
      ],
    },
  ],
};

export const legalPages = [privacyPage, cookiePage] as const;
