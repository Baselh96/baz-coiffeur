// src/components/termin/CancelByEmailSection.tsx
"use client";

import React, { useState } from "react";
import { Search, Trash2 } from "lucide-react";
import { Locale } from "@/data/translations";

export interface CustomerBookingLookup {
  id: string;
  name: string;
  email: string;
  date: string;
  startTime: string;
  durationMinutes: number;
  serviceSummary: string;
  status: "booked" | "completed" | "cancelled";
}

interface CancelByEmailSectionProps {
  lang: Locale;
  bookings: CustomerBookingLookup[];
  onCancelBooking: (id: string) => void;
}

export function CancelByEmailSection({
  lang,
  bookings,
  onCancelBooking,
}: CancelByEmailSectionProps) {
  const [nameQuery, setNameQuery] = useState("");
  const [emailQuery, setEmailQuery] = useState("");
  const [results, setResults] = useState<CustomerBookingLookup[] | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const n = nameQuery.trim().toLowerCase();
    const em = emailQuery.trim().toLowerCase();
    if (!n || !em) return;

    const matches = bookings.filter(
      (b) =>
        b.name.trim().toLowerCase() === n &&
        b.email.trim().toLowerCase() === em &&
        b.status === "booked"
    );
    setResults(matches);
  };

  return (
    <section className="rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/60 p-6 space-y-4">
      <div>
        <h2 className="text-lg font-bold">
          {lang === "ar"
            ? "البحث عن موعد وإلغاؤه"
            : lang === "en"
            ? "Find & Cancel Appointment"
            : "Termin finden & stornieren"}
        </h2>
        <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
          {lang === "ar"
            ? "أدخل الاسم والبريد الإلكتروني المستخدمين أثناء الحجز."
            : lang === "en"
            ? "Enter the name and email you used when booking."
            : "Geben Sie den Namen und die E-Mail-Adresse ein, die bei der Buchung verwendet wurden."}
        </p>
      </div>

      <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <input
          type="text"
          required
          value={nameQuery}
          onChange={(e) => setNameQuery(e.target.value)}
          placeholder={lang === "ar" ? "الاسم" : lang === "en" ? "Name" : "Name"}
          className="rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-custom"
        />
        <input
          type="email"
          required
          value={emailQuery}
          onChange={(e) => setEmailQuery(e.target.value)}
          placeholder={lang === "ar" ? "البريد الإلكتروني" : "E-Mail"}
          className="rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-custom"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold-custom text-black font-bold text-sm py-2.5 px-4 hover:bg-neutral-900 hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer"
        >
          <Search className="w-4 h-4" />
          <span>{lang === "ar" ? "بحث" : lang === "en" ? "Find" : "Suchen"}</span>
        </button>
      </form>

      {results !== null && (
        <div className="space-y-2 pt-2">
          {results.length === 0 ? (
            <p className="text-xs text-neutral-500">
              {lang === "ar"
                ? "لم يتم العثور على مواعيد نشطة."
                : lang === "en"
                ? "No active appointments found."
                : "Keine aktiven Termine gefunden."}
            </p>
          ) : (
            results.map((apt) => (
              <div
                key={apt.id}
                className="rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="text-sm">
                  <p className="font-bold">
                    {apt.date} · <span className="text-gold-custom">{apt.startTime} Uhr</span> ({apt.durationMinutes} Min.)
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    {apt.serviceSummary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onCancelBooking(apt.id);
                    setResults((prev) => (prev ? prev.filter((r) => r.id !== apt.id) : []));
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 text-xs font-semibold hover:bg-red-500/20 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{lang === "ar" ? "إلغاء الموعد" : lang === "en" ? "Cancel" : "Stornieren"}</span>
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </section>
  );
}