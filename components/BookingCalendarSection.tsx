// src/components/BookingCalendarSection.tsx
"use client";

import { getSlotsForDate, toIsoDate } from "@/app/termin/types";
import { Locale } from "@/data/translations";
import React, { useState } from "react";
import { useLanguage } from "./LanguageContext";

interface BookingCalendarSectionProps {
  lang: Locale;
  selectedDate: string;
  selectedTime: string;
  bookedTimes: Set<string>;
  onSelectDate: (iso: string) => void;
  onSelectTime: (slot: string) => void;
}

export function BookingCalendarSection({
  lang,
  selectedDate,
  selectedTime,
  bookedTimes,
  onSelectDate,
  onSelectTime,
}: BookingCalendarSectionProps) {
  const { t } = useLanguage();
  const isRtl = lang === "ar";
  const todayIso = toIsoDate(new Date());

  // Arrays aus translations holen
  const weekdays = t("booking.calendar.weekdays") as unknown as string[];
  const months = t("booking.calendar.months") as unknown as string[];

  const [currentMonth, setCurrentMonth] = useState<Date>(() => {
    const [y, m] = selectedDate.split("-").map(Number);
    return new Date(y || new Date().getFullYear(), (m || 1) - 1, 1);
  });

  const calendarDays = getCalendarDays(currentMonth, todayIso);
  const allSlotsForDay = getSlotsForDate(selectedDate);

  const now = new Date();
  const canGoPrevMonth =
    currentMonth.getFullYear() > now.getFullYear() ||
    (currentMonth.getFullYear() === now.getFullYear() &&
      currentMonth.getMonth() > now.getMonth());

  return (
    <div className="space-y-6">
      {/* Kalender */}
      <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/60 p-5 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">
            {t("booking.calendar.step1")}
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setCurrentMonth(
                  (prev) =>
                    new Date(prev.getFullYear(), prev.getMonth() - 1, 1),
                )
              }
              disabled={!canGoPrevMonth}
              aria-label="Vorheriger Monat"
              className="h-9 w-9 rounded-lg border border-neutral-200 dark:border-neutral-700 flex items-center justify-center text-sm font-medium disabled:opacity-30 hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:border-gold-custom transition-colors"
            >
              {isRtl ? "›" : "‹"}
            </button>
            <span className="min-w-[130px] text-center font-semibold text-sm">
              {months[currentMonth.getMonth()]} {currentMonth.getFullYear()}
            </span>
            <button
              type="button"
              onClick={() =>
                setCurrentMonth(
                  (prev) =>
                    new Date(prev.getFullYear(), prev.getMonth() + 1, 1),
                )
              }
              aria-label="Nächster Monat"
              className="h-9 w-9 rounded-lg border border-neutral-200 dark:border-neutral-700 flex items-center justify-center text-sm font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:border-gold-custom transition-colors"
            >
              {isRtl ? "‹" : "›"}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1.5 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-2">
          {weekdays.map((day) => (
            <div key={day} className="py-1">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1.5">
          {calendarDays.map((cell, idx) => {
            if (!cell) {
              return <div key={`empty-${idx}`} className="h-10" />;
            }

            const isSelected = cell.iso === selectedDate;
            return (
              <button
                key={cell.iso}
                type="button"
                disabled={cell.disabled}
                onClick={() => onSelectDate(cell.iso)}
                className={`h-10 rounded-xl text-sm font-medium transition-all ${
                  isSelected
                    ? "bg-gold-custom text-black font-bold shadow-sm"
                    : cell.disabled
                      ? "text-neutral-400 dark:text-neutral-600 line-through cursor-not-allowed opacity-50"
                      : "bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-gold-custom"
                }`}
              >
                {cell.day}
              </button>
            );
          })}
        </div>

        <p className="mt-3 text-xs text-neutral-500 dark:text-neutral-400">
          {t("booking.calendar.hoursHint")}
        </p>
      </div>

      {/* Freie Zeitslots */}
      <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/60 p-5 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">
            {t("booking.calendar.step2")}
          </h2>
          {selectedDate && (
            <span className="text-xs font-medium px-2.5 py-1 rounded-lg bg-neutral-200/70 dark:bg-neutral-800">
              {selectedDate}
            </span>
          )}
        </div>

        {!selectedDate ? (
          <p className="text-sm text-neutral-500">
            {t("booking.calendar.selectDateFirst")}
          </p>
        ) : allSlotsForDay.length === 0 ? (
          <p className="text-sm text-neutral-500">
            {t("booking.calendar.closedSunday")}
          </p>
        ) : (
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
            {allSlotsForDay.map((slot) => {
              const isBooked = bookedTimes.has(slot);
              const isSelected = selectedTime === slot;

              return (
                <button
                  key={slot}
                  type="button"
                  disabled={isBooked}
                  onClick={() => onSelectTime(slot)}
                  className={`py-2.5 px-3 rounded-xl text-sm font-medium border transition-all flex flex-col items-center justify-center ${
                    isBooked
                      ? "border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900/40 text-neutral-400 dark:text-neutral-600 cursor-not-allowed"
                      : isSelected
                        ? "border-gold-custom bg-gold-custom text-black font-bold shadow-sm"
                        : "border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:border-gold-custom"
                  }`}
                >
                  <span>{slot}</span>
                  {isBooked && (
                    <span className="text-[10px] uppercase tracking-wider mt-0.5">
                      {t("booking.calendar.bookedLabel")}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function getCalendarDays(currentMonth: Date, todayIso: string) {
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startOffset = (firstDay.getDay() + 6) % 7;

  const cells: Array<{ iso: string; day: number; disabled: boolean } | null> =
    [];
  for (let i = 0; i < startOffset; i++) cells.push(null);

  for (let day = 1; day <= daysInMonth; day++) {
    const dateObj = new Date(year, month, day);
    const iso = toIsoDate(dateObj);
    cells.push({
      iso,
      day,
      disabled: iso < todayIso || dateObj.getDay() === 0,
    });
  }
  return cells;
}