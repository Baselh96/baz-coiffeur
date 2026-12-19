// src/app/termin/page.tsx
import { BookingHero } from "@/components/BookingHero";
import { BookingWorkspace } from "@/components/BookingWorkspace";
import Header from "@/components/Header";
import type { Metadata } from "next";
//import { BookingWorkspace } from "@/components/termin/BookingWorkspace";

export const metadata: Metadata = {
  title: "Termin buchen | BAZ Coiffeur Zürich Oerlikon",
  description:
    "Buchen Sie Ihren Termin online beim BAZ Coiffeur an der Franklinstrasse 5 in 8050 Zürich Oerlikon – freie Zeiten sehen, Service wählen und Notiz hinterlassen.",
};

export default function TerminPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 transition-colors duration-300">
      {/* Header ganz oben auf der Seite */}
      <Header />
      <BookingHero />
      <BookingWorkspace />
    </main>
  );
}
