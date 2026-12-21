import type { NavItem, SiteInfo, UiLabels } from "./types";

export const site: SiteInfo = {
  name: "GymBoom",
  tagline: "Energia esplosiva, disciplina pulita.",
  description:
    "GymBoom è la palestra di Milano per chi vuole risultati veri: forza, CrossFit, cardio, equilibrio e meditazione con trainer certificati. Prova gratuita di 7 giorni.",
  phone: "+39 02 8473 2190",
  phoneHref: "tel:+390284732190",
  email: "info@gymboom.it",
  address: {
    street: "Viale Monte Nero 42",
    zip: "20135",
    city: "Milano",
    province: "MI",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Viale%20Monte%20Nero%2042%2C%2020135%20Milano%20MI",
  socials: [
    { platform: "instagram", label: "GymBoom su Instagram", href: "https://www.instagram.com/gymboom" },
    { platform: "facebook", label: "GymBoom su Facebook", href: "https://www.facebook.com/gymboom" },
    { platform: "youtube", label: "GymBoom su YouTube", href: "https://www.youtube.com/gymboom" },
  ],
};

export const nav: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Chi siamo", href: "#chi-siamo" },
  { label: "Corsi", href: "#corsi" },
  { label: "Orari", href: "#orari" },
  { label: "Abbonamenti", href: "#abbonamenti" },
  { label: "Trainer", href: "#trainer" },
  { label: "Contatti", href: "#contatti" },
];

export const ui: UiLabels = {
  skipToContent: "Vai al contenuto principale",
  primaryNav: "Navigazione principale",
  openMenu: "Apri il menu",
  closeMenu: "Chiudi il menu",
  menuTitle: "Menu",
  joinCta: { label: "Iscriviti ora", href: "#abbonamenti" },
  prevSlide: "Slide precedente",
  nextSlide: "Slide successiva",
  goToSlide: "Vai alla slide",
  slideOf: "di",
  pauseSlider: "Metti in pausa lo slider",
  playSlider: "Avvia lo slider",
  playVideo: "Riproduci il video",
  closeVideo: "Chiudi il video",
  videoDialogTitle: "Video di presentazione GymBoom",
  ratingOutOf: "su 5",
  reviewsLabel: "recensioni",
  backToTop: "Torna all'inizio",
};
