// src/components/AdminAppointmentList.tsx
"use client";

import React from "react";
import {
  Calendar,
  Check,
  FileText,
  Phone,
  RotateCcw,
  Scissors,
  X,
} from "lucide-react";
import { AdminAppointment, AppointmentStatus } from "@/app/admin/types";

interface AdminAppointmentListProps {
  appointments: AdminAppointment[];
  dateFilter: string; // "YYYY-MM-DD" oder "ALL"
  statusFilter: "ALL" | AppointmentStatus;
  todayIso: string;
  onChangeDateFilter: (date: string) => void;
  onChangeStatusFilter: (status: "ALL" | AppointmentStatus) => void;
  onUpdateStatus: (id: string, status: AppointmentStatus) => void;
}

const STATUS_BADGES: Record<
  AppointmentStatus,
  { label: string; className: string }
> = {
  booked: {
    label: "Gebucht",
    className:
      "bg-gold-custom/15 text-gold-custom border border-gold-custom/30",
  },
  completed: {
    label: "Erledigt",
    className:
      "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25",
  },
  cancelled: {
    label: "Storniert",
    className:
      "bg-neutral-200/70 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400 border border-neutral-300/60 dark:border-neutral-700",
  },
};

export function AdminAppointmentList({
  appointments,
  dateFilter,
  statusFilter,
  todayIso,
  onChangeDateFilter,
  onChangeStatusFilter,
  onUpdateStatus,
}: AdminAppointmentListProps) {
  return (
    <div className="space-y-5">
      {/* Filterleiste */}
      <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/60 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Datums-Schnellwahl */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onChangeDateFilter(todayIso)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              dateFilter === todayIso
                ? "bg-gold-custom text-black"
                : "bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-gold-custom"
            }`}
          >
            Heute
          </button>

          <button
            type="button"
            onClick={() => onChangeDateFilter("ALL")}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              dateFilter === "ALL"
                ? "bg-gold-custom text-black"
                : "bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-gold-custom"
            }`}
          >
            Alle Tage
          </button>

          <div className="relative flex items-center">
            <Calendar className="w-3.5 h-3.5 text-gold-custom absolute start-3 pointer-events-none" />
            <input
              type="date"
              value={dateFilter === "ALL" ? "" : dateFilter}
              onChange={(e) =>
                onChangeDateFilter(e.target.value ? e.target.value : "ALL")
              }
              className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 ps-8 pe-3 py-1.5 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-gold-custom"
            />
          </div>
        </div>

        {/* Status-Tabs */}
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { key: "ALL", label: "Alle" },
              { key: "booked", label: "Gebucht" },
              { key: "completed", label: "Erledigt" },
              { key: "cancelled", label: "Storniert" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => onChangeStatusFilter(tab.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                statusFilter === tab.key
                  ? "bg-neutral-900 dark:bg-white text-white dark:text-neutral-950"
                  : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200/60 dark:hover:bg-neutral-800"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Terminkarten */}
      {appointments.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-neutral-300 dark:border-neutral-800 p-10 text-center">
          <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
            Für diese Auswahl sind aktuell keine Termine vorhanden.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {appointments.map((apt) => {
            const badge = STATUS_BADGES[apt.status];
            const isCancelled = apt.status === "cancelled";

            return (
              <div
                key={apt.id}
                className={`rounded-2xl border transition-all p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  isCancelled
                    ? "border-neutral-200/70 dark:border-neutral-800/60 bg-neutral-50/40 dark:bg-neutral-900/30 opacity-70"
                    : "border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/80 shadow-xs"
                }`}
              >
                {/* Links: Uhrzeit + Kundendaten */}
                <div className="flex items-start gap-4">
                  {/* Zeit-Pill */}
                  <div className="shrink-0 rounded-xl bg-neutral-100 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 px-3.5 py-2.5 text-center min-w-[84px]">
                    <span className="block text-base font-bold text-gold-custom leading-tight">
                      {apt.time}
                    </span>
                    <span className="block text-[11px] text-neutral-500 dark:text-neutral-400 mt-0.5">
                      {apt.date}
                    </span>
                  </div>

                  {/* Details */}
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3
                        className={`text-base font-bold ${
                          isCancelled ? "line-through text-neutral-500" : ""
                        }`}
                      >
                        {apt.name}
                      </h3>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${badge.className}`}
                      >
                        {badge.label}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-neutral-600 dark:text-neutral-400">
                      {apt.phone && (
                        <a
                          href={`tel:${apt.phone.replace(/\s+/g, "")}`}
                          className="inline-flex items-center gap-1.5 hover:text-gold-custom transition-colors font-medium"
                        >
                          <Phone className="w-3.5 h-3.5 text-gold-custom" />
                          <span>{apt.phone}</span>
                        </a>
                      )}

                      {apt.service && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 font-medium">
                          <Scissors className="w-3 h-3 text-gold-custom" />
                          <span>{apt.service}</span>
                        </span>
                      )}
                    </div>

                    {apt.notes && (
                      <p className="inline-flex items-start gap-1.5 text-xs text-neutral-600 dark:text-neutral-300 bg-neutral-50 dark:bg-neutral-950/70 border border-neutral-200/70 dark:border-neutral-800 rounded-xl px-3 py-1.5 mt-1">
                        <FileText className="w-3.5 h-3.5 text-gold-custom shrink-0 mt-0.5" />
                        <span>{apt.notes}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Rechts: Schnellaktionen */}
                <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                  {apt.status === "booked" && (
                    <>
                      <button
                        type="button"
                        onClick={() => onUpdateStatus(apt.id, "completed")}
                        title="Als erledigt markieren"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Erledigt</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onUpdateStatus(apt.id, "cancelled")}
                        title="Termin stornieren (Slot wieder freigeben)"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>Stornieren</span>
                      </button>
                    </>
                  )}

                  {apt.status !== "booked" && (
                    <button
                      type="button"
                      onClick={() => onUpdateStatus(apt.id, "booked")}
                      title="Wieder auf gebucht setzen"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-neutral-200 dark:border-neutral-700 hover:border-gold-custom text-xs font-medium text-neutral-700 dark:text-neutral-300 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reaktivieren</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}