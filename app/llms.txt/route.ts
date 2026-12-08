// src/app/llms.txt/route.ts
import { NextResponse } from "next/server";
import { SALON_DATA } from "@/data/salonData";
import { getBasePath } from "@/utils/getBasePath";

export const dynamic = "force-static";

const baseUrl = getBasePath();

export async function GET() {
  const content = `# ${SALON_DATA.name} (BAZ Friseur / Barber Zürich Oerlikon)

> Ihr Coiffeur & Friseursalon für Damen, Herren und Kinder an der Franklinstrasse 5 in 8050 Zürich Oerlikon (wenige Gehminuten vom Bahnhof Oerlikon). Qualität, Sauberkeit, persönliche Beratung und Kundenzufriedenheit stehen bei uns im Mittelpunkt.
> Family-friendly hairdresser and barber shop in Zurich Oerlikon (Franklinstrasse 5, 8050 Zurich).
> صالون حلاقة وكوافير للعائلة (للرجال والنساء والأطفال) في زيورخ أورليكون.

## Überblick & Besonderheiten
- **Salonname:** ${SALON_DATA.name} (auch bekannt als BAZ Friseur / BAZ Barber Oerlikon)
- **Zielgruppe:** Damen, Herren und Kinder (Familien-Coiffeur)
- **Gesprochene Sprachen im Salon:** Deutsch, Englisch, Arabisch
- **Lage & Erreichbarkeit:** Zentral in Zürich Oerlikon (Kreis 11 / Zürich Nord), nahe Bahnhof Oerlikon, Sternen Oerlikon und Marktplatz Oerlikon
- **Parkplätze:** Eigene Kundenparkplätze Nr. 7 und 8 direkt hinter dem Haus vorhanden

## Kontakt & Standort
- **Adresse:** ${SALON_DATA.address} (8050 Zürich Oerlikon, Schweiz)
- **Telefon & Terminvereinbarung:** ${SALON_DATA.phone}
- **Website:** ${baseUrl}/

## Öffnungszeiten
- **Montag – Freitag:** 09:00 – 19:00
- **Samstag:** 09:00 – 18:00
- **Sonntag:** Geschlossen

## Seiten
- [Startseite](${baseUrl}/): Übersicht, Leistungen und Informationen zum Coiffeursalon in Zürich Oerlikon
- [Galerie](${baseUrl}/galerien): Fotos und Impressionen von Haarschnitten, Bartpflege, Styling und dem Salon
- [Kontakt & Anfahrt](${baseUrl}/kontakt): Adresse an der Franklinstrasse 5, Telefonnummer, Öffnungszeiten und Parkplätze

## Dienstleistungen (Services)
- **Herren & Barber:** Moderne & klassische Herrenhaarschnitte, Fade-Haarschnitte, Bartpflege & Bartformen, Rasur, Nasen- & Ohrhaar-Entfernung mit Wachs, Augenbrauenformen mit Fadentechnik
- **Damen:** Individuelle Damenhaarschnitte, Waschen, Schneiden, Föhnen & Styling, professionelle Haarfärbungen, Mèches & Strähnen, Augenbrauenformen mit Fadentechnik
- **Kinder:** Geduldige und präzise Kinderhaarschnitte für Jungen und Mädchen
- **English Summary:** Men's & women's haircuts, fade cuts, beard trim & grooming, hair coloring, highlights (mèches), threading (eyebrow shaping), and kids' haircuts in Zurich Oerlikon.
`;

  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}