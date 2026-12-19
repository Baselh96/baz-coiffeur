// src/components/BookingFormSection.tsx
"use client";

import { MockBooking, SALON_SERVICES } from "@/app/termin/types";
import { Locale } from "@/data/translations";
import React, { useEffect, useRef, useState } from "react";
import { useLanguage } from "./LanguageContext";
import {
  Calendar,
  Check,
  ChevronDown,
  Clock,
  MapPin,
  Phone,
  Sparkles,
  User,
} from "lucide-react";
import { BookingConformedSection } from "./BookingConformedSection";

interface BookingFormSectionProps {
  lang: Locale;
  selectedDate: string;
  selectedTime: string;
  confirmedBooking: MockBooking | null;
  onCreateBooking: (booking: Omit<MockBooking, "date" | "time">) => boolean;
  onResetBooking: () => void;
}

export function BookingFormSection({
  lang,
  selectedDate,
  selectedTime,
  confirmedBooking,
  onCreateBooking,
  onResetBooking,
}: BookingFormSectionProps) {
  const { t } = useLanguage();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [notes, setNotes] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isServiceOpen, setIsServiceOpen] = useState(false);
  const serviceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (
        serviceRef.current &&
        !serviceRef.current.contains(e.target as Node)
      ) {
        setIsServiceOpen(false);
      }
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!selectedDate || !selectedTime || !name.trim()) {
      setErrorMessage(t("booking.form.missingFieldsError"));
      return;
    }

    const ok = onCreateBooking({
      name: name.trim(),
      phone: phone.trim() || undefined,
      service: service.trim() || undefined,
      notes: notes.trim() || undefined,
    });

    if (ok) {
      setName("");
      setPhone("");
      setService("");
      setNotes("");
    }
  };

  if (confirmedBooking) {
    return (
      <BookingConformedSection
        confirmedBooking={confirmedBooking}
        onResetBooking={onResetBooking}
      />
    );
  }
  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/60 p-5 sm:p-6 space-y-4 sticky top-6"
    >
      <h2 className="text-lg font-semibold">{t("booking.form.step3")}</h2>

      <div className="rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-3.5 text-sm flex items-center justify-between">
        <span className="text-neutral-500 dark:text-neutral-400">
          {selectedDate || "—"}
        </span>
        <span className="font-bold text-gold-custom">
          {selectedTime ? `${selectedTime} Uhr` : "--:--"}
        </span>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1.5">
          {t("booking.form.nameLabel")}
        </label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t("booking.form.namePlaceholder")}
          className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-custom"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1.5">
          {t("booking.form.phoneLabel")}
        </label>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder={t("booking.form.phonePlaceholder")}
          className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-custom"
        />
      </div>

      <div ref={serviceRef} className="relative">
        <label className="block text-sm font-medium mb-1.5">
          {t("booking.form.serviceLabel")}{" "}
          <span className="text-xs font-normal text-neutral-500">
            {t("booking.form.serviceOptional")}
          </span>
        </label>

        <button
          type="button"
          onClick={() => setIsServiceOpen(!isServiceOpen)}
          className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 px-3.5 py-2.5 pe-10 text-sm text-left text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-gold-custom cursor-pointer relative"
        >
          <span className={service ? "" : "text-neutral-400"}>
            {service || t("booking.form.servicePlaceholder")}
          </span>
          <ChevronDown
            className={`w-4 h-4 text-gold-custom absolute end-3.5 top-1/2 -translate-y-1/2 pointer-events-none transition-transform duration-300 ${
              isServiceOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isServiceOpen && (
          <div className="absolute start-0 end-0 mt-2 w-full bg-white dark:bg-neutral-900 rounded-2xl py-2 shadow-xl border border-black/5 dark:border-white/10 z-50 max-h-60 overflow-y-auto">
            <button
              type="button"
              onClick={() => {
                setService("");
                setIsServiceOpen(false);
              }}
              className={`w-full px-4 py-2 text-sm flex items-center justify-between transition hover:bg-black/[0.04] dark:hover:bg-white/[0.06] ${
                service === ""
                  ? "font-bold text-gold-custom"
                  : "text-black/80 dark:text-white/80"
              }`}
            >
              <span>{t("booking.form.servicePlaceholder")}</span>
              {service === "" && (
                <Check className="w-3.5 h-3.5 text-gold-custom" />
              )}
            </button>

            {SALON_SERVICES[lang].map((srv) => (
              <button
                key={srv}
                type="button"
                onClick={() => {
                  setService(srv);
                  setIsServiceOpen(false);
                }}
                className={`w-full px-4 py-2 text-sm flex items-center justify-between transition hover:bg-black/[0.04] dark:hover:bg-white/[0.06] ${
                  service === srv
                    ? "font-bold text-gold-custom"
                    : "text-black/80 dark:text-white/80"
                }`}
              >
                <span>{srv}</span>
                {service === srv && (
                  <Check className="w-3.5 h-3.5 text-gold-custom" />
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1.5">
          {t("booking.form.notesLabel")}{" "}
          <span className="text-xs font-normal text-neutral-500">
            {t("booking.form.notesOptional")}
          </span>
        </label>
        <textarea
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={t("booking.form.notesPlaceholder")}
          className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-custom resize-none"
        />
      </div>

      {errorMessage && (
        <p className="text-sm text-red-600 dark:text-red-400">{errorMessage}</p>
      )}

      <button
        type="submit"
        className="w-full py-3 px-5 rounded-xl bg-gold-custom hover:bg-white hover:text-black text-black font-bold text-sm transition-colors shadow-sm cursor-pointer"
      >
        {t("booking.form.submitBtn")}
      </button>

      <p className="text-xs text-center text-neutral-500 dark:text-neutral-400 pt-1">
        {t("booking.form.addressHint")}
      </p>
    </form>
  );
}
