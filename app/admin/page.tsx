// src/app/admin/page.tsx
import type { Metadata } from "next";
import { AdminWorkspace } from "@/components/AdminWorkspace";

export const metadata: Metadata = {
  title: "Admin Terminübersicht | BAZ Coiffeur",
  description: "Interne Terminverwaltung für BAZ Coiffeur Zürich Oerlikon.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 transition-colors duration-300">
      <AdminWorkspace />
    </main>
  );
}