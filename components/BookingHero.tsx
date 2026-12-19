// src/components/BookingHero.tsx
"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";

export function BookingHero() {
  const { t } = useLanguage();

  return (
    <section className="pt-10 pb-6 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      {/* <Link
        href="/"
        className="inline-flex items-center text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors mb-4"
      >
        {t("booking.backHome")}
      </Link>

      <div className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20 mb-3">
        {t("booking.badge")}
      </div> */}

      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
        {t("booking.title")}
      </h1>
      <p className="mt-2 text-neutral-600 dark:text-neutral-400 max-w-2xl">
        {t("booking.subtitle")}
      </p>
    </section>
  );
}