/**
 * Contratto dati di GymBoom.
 * I file in src/content/*.ts esportano costanti tipizzate con questi tipi.
 * I componenti leggono SOLO da qui: nessun testo hardcoded nelle sezioni.
 */

export type ImageAsset = {
  src: string;
  alt: string;
};

export type Cta = {
  label: string;
  href: string;
};

export type SectionHeading = {
  eyebrow: string;
  title: string;
  description?: string;
};

export type SocialPlatform = "instagram" | "facebook" | "youtube";

export type SocialLink = {
  platform: SocialPlatform;
  label: string; // usato come aria-label, es. "Instagram di Marco Rinaldi"
  href: string;
};

/* ---------- site.ts ---------- */
export type NavItem = { label: string; href: `#${string}` };

export type SiteInfo = {
  name: string; // "GymBoom"
  tagline: string;
  description: string; // meta description
  phone: string; // formattato per la lettura
  phoneHref: string; // "tel:+39..."
  email: string;
  address: { street: string; zip: string; city: string; province: string };
  mapsUrl: string;
  socials: SocialLink[];
};

export type UiLabels = {
  skipToContent: string;
  primaryNav: string;
  openMenu: string;
  closeMenu: string;
  menuTitle: string;
  joinCta: Cta; // "Iscriviti ora"
  prevSlide: string;
  nextSlide: string;
  goToSlide: string; // "Vai alla slide" (+ numero)
  slideOf: string; // "di" → "1 di 3"
  pauseSlider: string;
  playSlider: string;
  playVideo: string;
  closeVideo: string;
  videoDialogTitle: string;
  ratingOutOf: string; // "su 5"
  reviewsLabel: string; // "recensioni"
  backToTop: string;
};

/* ---------- hero.ts ---------- */
export type HeroSlide = {
  id: string;
  eyebrow: string;
  title: string; // prima riga
  highlight: string; // seconda riga, in colore accento
  description: string;
  image: ImageAsset;
  primaryCta: Cta;
  secondaryCta: Cta;
};

/* ---------- promo.ts ---------- */
export type PromoItem = { text: string };

/* ---------- intro.ts ---------- */
export type IntroContent = SectionHeading & {
  paragraphs: string[];
  bullets: string[]; // 3 punti
  badge: { value: string; label: string }; // es. "12+" / "anni di esperienza"
  image: ImageAsset;
  link: Cta;
  videoLabel: string; // "Guarda come funziona"
  videoId: string; // ID YouTube generico
  videoTitle: string;
};

/* ---------- benefits.ts ---------- */
export type BenefitIcon = "dumbbell" | "heart-pulse" | "users" | "timer" | "flame" | "trophy";

export type Benefit = {
  icon: BenefitIcon;
  title: string;
  description: string;
  link: Cta;
};

/* ---------- stats.ts ---------- */
export type Stat = {
  value: number;
  suffix: string; // "+", "k", "h", "%"...
  label: string;
};

export type StatsContent = SectionHeading & {
  backgroundImage: ImageAsset;
};

/* ---------- programs.ts ---------- */
export type Program = {
  id: "forza" | "crossfit" | "equilibrio" | "cardio" | "meditazione";
  name: string;
  tagline: string;
  description: string;
  image: ImageAsset;
  features: string[]; // 4 inclusi
  price: number; // € / anno, scontato
  originalPrice: number; // € / anno, pieno
};

export type ProgramsContent = SectionHeading & {
  planLabel: string; // "Abbonamento annuale"
  perYear: string; // "/anno"
  saveBadge: string; // "Risparmia 20%"
  includedLabel: string; // "Cosa include"
  originalPriceLabel: string; // "invece di" (per screen reader)
  cta: Cta; // "Inizia oggi"
};

/* ---------- media.ts ---------- */
export type MediaCaption = {
  icon: BenefitIcon;
  title: string;
  text: string;
};

export type MediaContent = SectionHeading & {
  images: [ImageAsset, ImageAsset];
  playLabel: string;
  captions: MediaCaption[]; // 3
};

/* ---------- faq.ts ---------- */
export type Faq = { question: string; answer: string };

export type FaqContent = SectionHeading & {
  cta: Cta;
};

/* ---------- method.ts ---------- */
export type Step = {
  number: string; // "01"
  title: string;
  description: string;
};

export type MethodContent = SectionHeading & {
  ctaCaption: string; // "Chiamaci ora"
  backgroundImage: ImageAsset;
};

/* ---------- trainers.ts ---------- */
export type Trainer = {
  name: string;
  specialty: string;
  bio: string;
  image: ImageAsset;
  rating: number; // es. 4.9
  reviews: number;
  socials: SocialLink[];
};

/* ---------- testimonials.ts ---------- */
export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar: ImageAsset;
};

export type TestimonialsContent = SectionHeading & {
  averageRating: number; // es. 4.9
  totalReviews: number;
  reviewsPrefix: string; // "su" → "su 1.240 recensioni"
  ratingCaption: string; // "Valutazione media dei nostri iscritti"
};

/* ---------- hours.ts ---------- */
export type OpeningHour = { days: string; hours: string };

/* ---------- footer.ts ---------- */
export type NewsletterContent = {
  title: string;
  description: string;
  emailLabel: string; // label sr-only
  placeholder: string;
  buttonLabel: string;
  privacyNote: string;
  successMessage: string; // mostrato dopo l'invio, preceduto dall'email
};

export type FooterContent = {
  claim: string;
  contactsTitle: string;
  hoursTitle: string;
  linksTitle: string;
  mapLabel: string; // "Apri in Google Maps"
  copyright: string; // testo completo con anno (niente new Date(): cacheComponents è attivo)
  legalLinks: Cta[];
};

/* ---------- legal.ts (pagine /privacy e /cookie) ---------- */
export type LegalBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; caption: string; headers: string[]; rows: string[][] }
  | { type: "links"; items: Cta[] };

export type LegalSection = {
  id: string; // ancora per l'indice
  title: string;
  blocks: LegalBlock[];
};

export type LegalPageContent = {
  path: "/privacy" | "/cookie";
  eyebrow: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  updatedAt: string; // data leggibile, es. "17 dicembre 2026"
  intro: string;
  sections: LegalSection[];
};

export type LegalUi = {
  backHome: Cta; // "Torna al sito" → "/"
  tocTitle: string; // "In questa pagina"
  tocLabel: string; // aria-label del nav indice
  updatedLabel: string; // "Ultimo aggiornamento:"
  contactTitle: string;
  contactText: string;
  legalNavLabel: string; // aria-label del nav documenti legali
  newTabLabel: string; // sr-only per link esterni: "si apre in una nuova scheda"
};

/* ---------- cookie.ts (banner consenso + dialog preferenze) ---------- */

export type CookieCategory = {
  id: "necessary" | "analytics" | "marketing";
  title: string;
  description: string;
  /** Le necessarie sono sempre attive e non disattivabili. */
  locked: boolean;
};

export type CookieBannerContent = {
  title: string;
  description: string;
  acceptAllLabel: string;
  rejectAllLabel: string;
  manageLabel: string;
  policyLinkLabel: string;
  policyLinkHref: "/cookie";
};

export type CookieSettingsContent = {
  title: string;
  description: string;
  saveLabel: string;
  cancelLabel: string;
  categories: CookieCategory[];
};
