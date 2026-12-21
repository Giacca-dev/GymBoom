import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import { ConsentProvider } from "@/components/cookie/ConsentProvider";
import { CookieBanner } from "@/components/cookie/CookieBanner";
import { CookieSettings } from "@/components/cookie/CookieSettings";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { CONSENT_INLINE_SCRIPT } from "@/lib/consent";
import "./globals.css";

// ID di Google Tag Manager (tagmanager.google.com → Amministrazione → Installa Tag Manager)
const GTM_ID = "GTM-55TWMB34";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "GymBoom — Palestra, corsi e personal trainer",
  description:
    "GymBoom è la palestra che trasforma l'energia in risultati: sala pesi, CrossFit, cardio, equilibrio e meditazione con trainer certificati. Prova gratuita di 7 giorni.",
  keywords: ["palestra", "fitness", "crossfit", "personal trainer", "abbonamento palestra", "GymBoom"],
  openGraph: {
    title: "GymBoom — Allenati con energia esplosiva",
    description:
      "Corsi, sala pesi e trainer certificati. Scopri gli abbonamenti annuali GymBoom e inizia con 7 giorni gratis.",
    locale: "it_IT",
    type: "website",
    siteName: "GymBoom",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="it" className={`${inter.variable} ${bebas.variable} h-full`}>
      <head>
        {/*
         * Consent Mode v2: default "denied" per tutti i segnali PRIMA che GTM
         * carica qualsiasi tag. Se l'utente ha già scelto, lo script inline
         * riapplica subito il consenso salvato (nessun flash di tag non consensiti).
         * Deve stare in <head> prima di GoogleTagManager.
         */}
        <script dangerouslySetInnerHTML={{ __html: CONSENT_INLINE_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col">
        {GTM_ID && <GoogleTagManager gtmId={GTM_ID} />}
        {/* Senza JS i blocchi Reveal resterebbero nello stato iniziale nascosto */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
        <ConsentProvider>
          <MotionProvider>{children}</MotionProvider>
          <CookieBanner />
          <CookieSettings />
        </ConsentProvider>
      </body>
    </html>
  );
}
