"use client";

import { useLanguage } from "@/components/LanguageContext";
import { STATUS_STYLE } from "./AdminSection";
import { AppointmentDto } from "@/backend/models/dto/appointment.dto.model";

type Props = {
  appointments: AppointmentDto[];
  onSelect: (apt: AppointmentDto) => void;
};

export function DayView({ appointments, onSelect }: Props) {
  const { t } = useLanguage();

  if (appointments.length === 0) {
    return (
      <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 p-4">
        <p className="text-sm text-neutral-500 py-8 text-center">
          {t("admin.noAppointments")}
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 p-4 space-y-2.5">
      {appointments.map((apt) => (
        <button
          key={apt.id}
          type="button"
          onClick={() => onSelect(apt)}
          className={`w-full text-start rounded-xl border px-4 py-3 flex items-center justify-between gap-3 transition-colors cursor-pointer ${STATUS_STYLE[apt.status]}`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-xs font-bold shrink-0">{apt.startTime}</span>
            <span className="text-sm font-semibold text-neutral-900 dark:text-white truncate">
              {apt.name}
            </span>
          </div>
          <span className="text-[11px] text-neutral-600 dark:text-neutral-300 shrink-0">
            {apt.durationMinutes} {t("admin.minutes")} ·{" "}
            {t(`admin.status.${apt.status}`)}
          </span>
        </button>
      ))}
    </div>
  );
}
