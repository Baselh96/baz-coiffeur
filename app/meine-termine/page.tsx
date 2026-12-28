// src/app/meine-termine/page.tsx
import type { Metadata } from "next";
import { MyBookingsSection } from "@/components/MyBookingsSection";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Meine Termine | BAZ Coiffeur",
  description: "Gebuchte Termine finden und bei Bedarf stornieren.",
};

export default function MeineTerminePage() {
  return (
    <main className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 transition-colors duration-300">
      <Header />
      <MyBookingsSection />
    </main>
  );
}
