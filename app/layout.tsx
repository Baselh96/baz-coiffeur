// src/app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/components/LanguageContext";
import { translations } from "@/data/translations";
import { getBasePath } from "@/utils/getBasePath";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const meta = translations.de.metadata;
const SEO_TITLE =
  "BAZ Coiffeur Zürich Oerlikon – Damen, Herren & Kinder Friseur | Barber";

const SEO_DESCRIPTION =
  "BAZ Coiffeur & Friseur an der Franklinstrasse 5 in 8050 Zürich Oerlikon (nahe Bahnhof Oerlikon). Damen-, Herren- & Kinderhaarschnitte, Barber, Bartpflege, Mèches, Haare färben & Fadentechnik. Hairdresser & Barber in Zurich Oerlikon.";

export const metadata: Metadata = {
    publisher: "BAZ Coiffeur",
    robots: {
      index: true,
      follow: true,
      noarchive: true,
    },
  metadataBase: new URL(getBasePath()),
  alternates: {
    canonical: "./",
  },
  title: {
    default: SEO_TITLE,
    template: "%s | BAZ Coiffeur Zürich Oerlikon",
  },
  description: SEO_DESCRIPTION,
  keywords: [
    // Marke & Varianten
    "BAZ Coiffeur",
    "BAZ Friseur",
    "BAZ Coiffeur Zürich",
    "BAZ Coiffeur Oerlikon",
    "BAZ Barber Oerlikon",
    // Standort & Nähe (Zürich Oerlikon / 8050)
    "Coiffeur Zürich Oerlikon",
    "Friseur Zürich Oerlikon",
    "Coiffeur Oerlikon",
    "Friseur Oerlikon",
    "Coiffeur Bahnhof Oerlikon",
    "Coiffeur Franklinstrasse 5",
    "Coiffeur Franklinstrasse Zürich",
    "Coiffeur 8050 Zürich",
    "Friseur 8050 Zürich",
    "Coiffeur in der Nähe Oerlikon",
    "Coiffeursalon Zürich Nord",
    // Herren & Barber
    "Herrencoiffeur Zürich Oerlikon",
    "Herrenfriseur Oerlikon",
    "Herrenhaarschnitt Zürich Oerlikon",
    "Barber Shop Zürich Oerlikon",
    "Barber Oerlikon",
    "Bartpflege Zürich Oerlikon",
    "Fade Haarschnitt Zürich",
    "Augenbrauen zupfen Faden Zürich",
    "Fadentechnik Zürich Oerlikon",
    // Damen & Kinder
    "Damencoiffeur Zürich Oerlikon",
    "Damenfriseur Oerlikon",
    "Damenhaarschnitt Zürich Oerlikon",
    "Mèches Zürich Oerlikon",
    "Strähnen und Balayage Oerlikon",
    "Haare färben Zürich Oerlikon",
    "Föhnen und Styling Oerlikon",
    "Kindercoiffeur Zürich Oerlikon",
    "Kinderfriseur Oerlikon",
    // Englisch (Expats / International)
    "Hairdresser Zurich Oerlikon",
    "Hair salon Zurich Oerlikon",
    "Barber Zurich 8050",
    "Men's haircut Oerlikon",
    "Women's hairdresser Zurich",
    // Arabisch
    "حلاق زيورخ",
    "حلاق أورليكون",
    "صالون حلاقة زيورخ",
    "حلاق رجالي زيورخ",
    "كوافير زيورخ",
  ],
  authors: [{ name: "BAZ Coiffeur" }],
  openGraph: {
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    url: getBasePath(),
    siteName: "BAZ Coiffeur",
    locale: "de_CH",
    type: "website",
    images: [
      {
        url: "/images/salon-main.jpeg",
        width: 1200,
        height: 630,
        alt: meta.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: meta.title,
    description: "Ihr Coiffeur für die ganze Familie in Zürich Oerlikon. Professionelle Haarschnitte, Bartpflege.",
    images: ["/images/salon-main.jpeg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: "BAZ Coiffeur",alternateName: [
      "BAZ Friseur",
      "BAZ Coiffeur Zürich Oerlikon",
      "BAZ Barber Oerlikon",
    ],
    description: SEO_DESCRIPTION,
    image: getBasePath("/images/salon-main.jpeg"), // Absolute URL empfohlen für Schema.org
    telephone: "+41438172525",
    url: getBasePath(),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Franklinstrasse 5",
      addressLocality: "Zürich",
      addressRegion: "ZH",
      postalCode: "8050",
      addressCountry: "CH",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 47.4115, // Optional: Koordinaten für Oerlikon
      longitude: 8.5442,
    },
    areaServed: [
      { "@type": "City", name: "Zürich" },
      { "@type": "Place", name: "Zürich Oerlikon" },
      { "@type": "Place", name: "Zürich Nord" },
      { "@type": "Place", name: "Seebach" },
      { "@type": "Place", name: "Schwamendingen" },
    ],
    knowsLanguage: ["de", "en", "ar"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Coiffeur & Barber Dienstleistungen",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Herrenhaarschnitt & Barber",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Bartpflege & Rasur",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Damenhaarschnitt, Föhnen & Styling",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Mèches, Strähnen & Haare färben",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Kinderhaarschnitt",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Augenbrauen zupfen mit Fadentechnik",
          },
        },
      ],
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "19:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "18:00",
      },
    ],
    priceRange: "$$",
  };

  return (
    <html lang="de" dir="ltr" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 transition-colors duration-300 min-h-screen flex flex-col font-sans`}>
        <LanguageProvider>
          <ThemeProvider>
            <div className="flex-grow">{children}</div>
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}