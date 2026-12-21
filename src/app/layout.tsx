import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import { MotionProvider } from "@/components/providers/MotionProvider";
import "./globals.css";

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
      <body className="min-h-full flex flex-col">
        {/* Senza JS i blocchi Reveal resterebbero nello stato iniziale nascosto */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
