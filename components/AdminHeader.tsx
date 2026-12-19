// src/components/AdminHeader.tsx
"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Plus } from "lucide-react";

interface AdminHeaderProps {
  onOpenNewModal: () => void;
}

export function AdminHeader({ onOpenNewModal }: AdminHeaderProps) {
  return (
    <section className="pt-10 pb-6 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors mb-4"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Zurück zur Startseite</span>
      </Link>

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-gold-custom/10 text-gold-custom border border-gold-custom/25 mb-3">
            Salon Verwaltung
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Terminübersicht
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
            Alle gebuchten Online- und Telefontermine im Überblick verwalten.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenNewModal}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gold-custom hover:bg-neutral-900 hover:text-white dark:hover:bg-white dark:hover:text-black text-black font-bold text-sm transition-colors shadow-sm cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Termin eintragen</span>
        </button>
      </div>
    </section>
  );
}