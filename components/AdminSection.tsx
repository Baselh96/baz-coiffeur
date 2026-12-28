"use client";

import React, { useEffect, useState } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Columns3,
  LayoutGrid,
  X,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { ViewMode } from "@/types";
import {
  formatDisplayDate,
  getNextAvailableDate,
  getWeekDates,
  shiftDate,
} from "@/services/calenderService";
import { DayView } from "./DayView";
import { WeekView } from "./WeekView";
import { BookingDetailDialog } from "./BookingDetailDialog";
import { CardsView } from "./CardsView";
import { AppointmentDto } from "@/backend/models/dto/appointment.dto.model";
import { AppointmentStatus } from "@/backend/models/db/appointment.db.model";

export const STATUS_STYLE: Record<AppointmentDto["status"], string> = {
  booked: "bg-gold-custom/15 text-gold-custom border-gold-custom/35",
  completed:
    "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
  cancelled:
    "bg-neutral-200/70 dark:bg-neutral-800 text-neutral-500 border-neutral-300 dark:border-neutral-700 line-through",
};

export function AdminSection() {
  const { t, locale: lang } = useLanguage();
  const isRtl = lang === "ar";
  const initialDate = getNextAvailableDate();
  const [appointments, setAppointments] = useState<AppointmentDto[]>([]);

  const [selectedDate, setSelectedDate] = useState(initialDate);
  const [viewMode, setViewMode] = useState<ViewMode>("cards");
  const [activeBooking, setActiveBooking] = useState<AppointmentDto | null>(
    null,
  );
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);

  // Smartphone als Default: Kacheln
  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      setViewMode("cards");
    } else {
      setViewMode("day");
    }

    loadAppointment();

    const interval = setInterval(loadAppointment, 30_000);
    return () => clearInterval(interval);
  }, []);

  const loadAppointment = async () => {
    try {
      const res = await fetch(
        `/api/appointments?date=${encodeURIComponent(selectedDate)}`,
        { cache: "no-store" },
      );

      if (!res.ok) {
        const errBody = await res.json().catch(() => null);
        throw new Error(
          errBody?.error || `Fehler beim Laden der Termine (${res.status})`,
        );
      }

      const data: { items?: AppointmentDto[] } | AppointmentDto[] =
        await res.json();

      const items = Array.isArray(data) ? data : (data.items ?? []);
      setAppointments(items);
    } catch (err) {
      console.error("load appointments failed:", err);
    }
  };

  const weekDates = getWeekDates(selectedDate);

  const dayAppointments = appointments
    .filter((a) => a.date === selectedDate)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  const handleStatusChange = async (id: string, status: AppointmentStatus) => {
    const previousAppointments = appointments;

    setStatusError(null);
    setIsUpdatingStatus(true);

    try {
      const res = await fetch(`/api/appointments/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
        cache: "no-store",
      });

      if (!res.ok) {
        const errBody = await res.json().catch(() => null);
        throw new Error(
          errBody?.error || `Status-Update fehlgeschlagen (${res.status})`,
        );
      }

      const updated: AppointmentDto = await res.json();
      setAppointments((prev) =>
        prev.map((a) => (a.id === id ? { ...a, ...updated } : a)),
      );
      setActiveBooking(null);
    } catch (err) {
      // Rollback bei Fehler
      setAppointments(previousAppointments);
      setStatusError(
        err instanceof Error
          ? err.message
          : "Status konnte nicht gespeichert werden.",
      );
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  const handleSelectBooking = (apt: AppointmentDto) => {
  setStatusError(null);
  setActiveBooking(apt);
};

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="py-12 px-4 max-w-6xl mx-auto space-y-6"
    >
      <div className="text-center mb-8 space-y-2">
        <h1 className="text-4xl font-bold text-center text-gold-custom">
          {t("admin.title")}
        </h1>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          {t("admin.subtitle")}
        </p>
      </div>

      {/* Datums-Steuerung & Ansichts-Umschalter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/60 p-3 sm:px-4">
        <div className="flex items-center justify-between sm:justify-start gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() =>
                setSelectedDate((d) =>
                  shiftDate(d, viewMode === "week" ? -7 : -1),
                )
              }
              className="h-9 w-9 sm:h-8 sm:w-8 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 flex items-center justify-center hover:border-gold-custom cursor-pointer"
              aria-label={t("admin.previous")}
            >
              {isRtl ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronLeft className="w-4 h-4" />
              )}
            </button>
            <span className="text-sm font-bold min-w-[92px] text-center">
              {formatDisplayDate(selectedDate)}
            </span>
            <button
              type="button"
              onClick={() =>
                setSelectedDate((d) =>
                  shiftDate(d, viewMode === "week" ? 7 : 1),
                )
              }
              className="h-9 w-9 sm:h-8 sm:w-8 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 flex items-center justify-center hover:border-gold-custom cursor-pointer"
              aria-label={t("admin.next")}
            >
              {isRtl ? (
                <ChevronLeft className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setSelectedDate(initialDate)}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 hover:border-gold-custom cursor-pointer"
          >
            {t("admin.today")}
          </button>
        </div>

        {/* Ansichts-Umschalter: auf Mobile 3 gleich breite Segmente */}
        <div className="grid grid-cols-3 sm:flex sm:items-center gap-1.5 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => setViewMode("cards")}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
              viewMode === "cards"
                ? "bg-gold-custom text-black"
                : "bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 hover:border-gold-custom"
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{t("admin.view.cards")}</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode("day")}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
              viewMode === "day"
                ? "bg-gold-custom text-black"
                : "bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 hover:border-gold-custom"
            }`}
          >
            <CalendarDays className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{t("admin.view.day")}</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode("week")}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
              viewMode === "week"
                ? "bg-gold-custom text-black"
                : "bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 hover:border-gold-custom"
            }`}
          >
            <Columns3 className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{t("admin.view.week")}</span>
          </button>
        </div>
      </div>

      {/* 1. Kacheln (Default auf Smartphone) */}
      {viewMode === "cards" && (
        <CardsView
          appointments={dayAppointments}
          onSelect={handleSelectBooking}
        />
      )}

      {/* 2. Tagesansicht (kompakte Blöcke wie Teams) */}
      {viewMode === "day" && (
        <DayView
          appointments={dayAppointments}
          onSelect={handleSelectBooking}
        />
      )}

      {/* 3. Wochenansicht (Mo-Sa Spalten) */}
      {viewMode === "week" && (
        <WeekView
          appointments={appointments}
          weekDates={weekDates}
          onSelect={handleSelectBooking}
        />
      )}

      {/* Detail-Dialog bei Klick auf Block oder Kachel */}
      {activeBooking && (
        <BookingDetailDialog
          booking={activeBooking}
          isUpdatingStatus={isUpdatingStatus}
          errorMessage={statusError}
          onClose={() => {
            setStatusError(null);
            setActiveBooking(null);
          }}
          onStatusChange={(id, status) => handleStatusChange(id, status)}
        />
      )}
    </div>
  );
}
