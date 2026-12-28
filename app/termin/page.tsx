import type { Metadata } from "next";
import { BookingSection } from "@/components/BookingSection";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Termin buchen | BAZ Coiffeur",
  description:
    "Services wählen, freien Stuhl reservieren oder Termin stornieren.",
};

export default function TerminPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 transition-colors duration-300">
      <Header />
      <BookingSection />
    </main>
  );
}
