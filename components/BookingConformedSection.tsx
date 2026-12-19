// src/components/BookingConformedSection.tsx
"use client";

import { MockBooking } from "@/app/termin/types";
import { useLanguage } from "./LanguageContext";

interface BookingFormSectionProps {
  confirmedBooking: MockBooking;
  onResetBooking: () => void;
}

export function BookingConformedSection({
  confirmedBooking,
  onResetBooking,
}: BookingFormSectionProps) {
  const { t } = useLanguage();

  return (
    <div className="rounded-3xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl p-6 sm:p-7 space-y-6 sticky top-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-none">
      {/* Zentrierter Titel (ohne Badge) & Dankestext */}
      <div className="text-center space-y-2">
        <div className="flex justify-center pb-1">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-custom text-black font-bold">
            ✓
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
          {t("booking.form.successTitle")}
        </h2>

        <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-sm mx-auto">
          {t("booking.form.successDesc")}
        </p>
      </div>

      {/* Moderner Bento-Terminblock */}
      <div className="rounded-2xl bg-neutral-100/80 dark:bg-neutral-950/90 p-4 flex items-center justify-between">
        <div>
          <span className="block text-[11px] uppercase tracking-wider text-neutral-400">
            {t("booking.form.summaryDate")}
          </span>
          <span className="text-base font-semibold text-neutral-900 dark:text-white tracking-tight">
            {confirmedBooking.date}
          </span>
        </div>

        <div className="px-3.5 py-1.5 rounded-xl bg-gold-custom text-black font-bold text-sm tracking-tight shadow-sm">
          {confirmedBooking.time} Uhr
        </div>
      </div>

      {/* Kompakte Detail-Zeilen */}
      <div className="space-y-2.5 text-sm">
        <div className="flex items-center justify-between py-1">
          <span className="text-neutral-400">
            {t("booking.form.summaryName")}
          </span>
          <span className="font-medium text-neutral-900 dark:text-white">
            {confirmedBooking.name}
          </span>
        </div>

        {confirmedBooking.phone && (
          <div className="flex items-center justify-between py-1">
            <span className="text-neutral-400">
              {t("booking.form.summaryPhone")}
            </span>
            <span className="font-medium text-neutral-900 dark:text-white">
              {confirmedBooking.phone}
            </span>
          </div>
        )}

        {confirmedBooking.service && (
          <div className="flex items-center justify-between gap-4 py-1">
            <span className="text-neutral-400 shrink-0">
              {t("booking.form.summaryService")}
            </span>
            <span className="px-2.5 py-0.5 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-xs font-medium text-neutral-800 dark:text-neutral-200 text-end">
              {confirmedBooking.service}
            </span>
          </div>
        )}

        {confirmedBooking.notes && (
          <div className="pt-2">
            <span className="block text-xs text-neutral-400 mb-1">
              {t("booking.form.summaryNotes")}
            </span>
            <p className="rounded-xl bg-neutral-50 dark:bg-neutral-950/70 px-3.5 py-2.5 text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
              {confirmedBooking.notes}
            </p>
          </div>
        )}
      </div>

      {/* Button im selben Stil wie beim Formular */}
      <div className="pt-1 space-y-3">
        <button
          type="button"
          onClick={onResetBooking}
          className="w-full py-3 px-5 rounded-xl bg-gold-custom hover:bg-white hover:text-black text-black font-bold text-sm transition-colors shadow-sm cursor-pointer"
        >
          {t("booking.form.bookAnotherBtn")}
        </button>

        <p className="text-xs text-center text-neutral-500 dark:text-neutral-400">
          {t("booking.form.addressHint")}
        </p>
      </div>
    </div>
  );
}
