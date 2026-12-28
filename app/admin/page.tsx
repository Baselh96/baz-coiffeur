import { AdminSection } from "@/components/AdminSection";
import Header from "@/components/Header";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Kalender | BAZ Coiffeur",
  description: "Interne Terminverwaltung im Teams-Kalenderstil für BAZ Coiffeur.",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 transition-colors duration-300">
      <Header />
      <AdminSection />
    </main>
  );
}