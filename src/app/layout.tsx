import type { Metadata } from "next";
import "@fontsource/newsreader/latin-400.css";
import "@fontsource/newsreader/latin-500.css";
import "@fontsource/newsreader/latin-600.css";
import "@fontsource/newsreader/latin-400-italic.css";
import "@fontsource/newsreader/latin-ext-400.css";
import "@fontsource/newsreader/latin-ext-500.css";
import "@fontsource/plus-jakarta-sans/latin-400.css";
import "@fontsource/plus-jakarta-sans/latin-500.css";
import "@fontsource/plus-jakarta-sans/latin-600.css";
import "@fontsource/plus-jakarta-sans/latin-700.css";
import "@fontsource/plus-jakarta-sans/latin-ext-400.css";
import "@fontsource/plus-jakarta-sans/latin-ext-500.css";
import "@fontsource/plus-jakarta-sans/latin-ext-600.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "@fontsource/jetbrains-mono/latin-600.css";
import "./globals.css";
import { PRACTITIONER } from "@/config/practitioner";

export const metadata: Metadata = {
  metadataBase: new URL(PRACTITIONER.siteUrl),
  title: {
    default: `${PRACTITIONER.fullName} — Étiopathe à ${PRACTITIONER.city} | Cabinet d'étiopathie`,
    template: `%s | ${PRACTITIONER.fullName}, Étiopathe à ${PRACTITIONER.city}`,
  },
  description: `Cabinet d'étiopathie à ${PRACTITIONER.city} (${PRACTITIONER.postalCode}). ${PRACTITIONER.fullName}, étiopathe diplômée de la ${PRACTITIONER.faculty} (membre du RNE). Thérapie manuelle causale pour nourrissons, enfants, adultes, femmes enceintes, sportifs et seniors.`,
  keywords: [
    `étiopathe ${PRACTITIONER.city}`,
    `cabinet d'étiopathie ${PRACTITIONER.city}`,
    `étiopathie ${PRACTITIONER.department}`,
    `thérapie manuelle ${PRACTITIONER.city}`,
    `lombalgie sciatique ${PRACTITIONER.city}`,
    `étiopathe nourrisson ${PRACTITIONER.city}`,
    `étiopathe grossesse ${PRACTITIONER.city}`,
    PRACTITIONER.fullName,
  ],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: PRACTITIONER.siteUrl,
    siteName: `Cabinet d'Étiopathie — ${PRACTITIONER.fullName}`,
    title: `${PRACTITIONER.fullName} — Étiopathe à ${PRACTITIONER.city}`,
    description: `Identifier la cause mécanique, soulager durablement. Cabinet d'étiopathie à ${PRACTITIONER.city} — Thérapie manuelle pour tous.`,
    images: [
      {
        url: "/images/cabinet-hero.jpg",
        width: 1200,
        height: 900,
        alt: `Cabinet d'étiopathie de ${PRACTITIONER.fullName} à ${PRACTITIONER.city}`,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth antialiased">
      <body className="min-h-screen bg-stone-canvas text-ink font-sans selection:bg-forest/15 selection:text-forest">
        {children}
      </body>
    </html>
  );
}
