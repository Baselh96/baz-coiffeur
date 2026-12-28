"use client";

import { useLanguage } from "@/components/LanguageContext";
import { STATUS_STYLE } from "./AdminSection";
import { AppointmentDto } from "@/backend/models/dto/appointment.dto.model";

type Props = {
  appointments: AppointmentDto[];
  onSelect: (apt: AppointmentDto) => void;
};

export function CardsView({ appointments, onSelect }: Props) {
  const { t } = useLanguage();

  if (appointments.length === 0) {
    return (
      <p className="text-sm text-neutral-500 py-8 text-center">
        {t("admin.noAppointments")}
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
      {appointments.map((apt) => (
        <button
          key={apt.id}
          type="button"
          onClick={() => onSelect(apt)}
          className="text-start rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-4 space-y-2 hover:border-gold-custom transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-bold text-gold-custom">
              {apt.startTime} · {apt.durationMinutes} {t("admin.minutes")}
            </span>
            <span
              className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${STATUS_STYLE[apt.status]}`}
            >
              {t(`admin.status.${apt.status}`)}
            </span>
          </div>

          <p className="font-bold text-sm">{apt.name}</p>

          <p className="text-xs text-neutral-600 dark:text-neutral-300">
            {apt.serviceSummary}
          </p>

          <p className="text-[11px] text-neutral-500">
            {t(`admin.chair.${apt.chairGroup}`)}
          </p>

          {apt.phone && (
            <p className="text-[11px] text-neutral-500">{apt.phone}</p>
          )}

          <p className="text-[11px] text-neutral-500">{apt.email}</p>
        </button>
      ))}
    </div>
  );
}
