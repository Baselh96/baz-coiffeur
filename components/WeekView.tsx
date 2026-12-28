"use client";

import { formatDisplayDate } from "@/services/calenderService";
import { STATUS_STYLE } from "./AdminSection";
import { AppointmentDto } from "@/backend/models/dto/appointment.dto.model";

type Props = {
  appointments: AppointmentDto[];
  weekDates: string[];
  onSelect: (apt: AppointmentDto) => void;
};

export function WeekView({ appointments, weekDates, onSelect }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
      {weekDates.map((iso) => {
        const list = appointments
          .filter((a) => a.date === iso)
          .sort((a, b) => a.startTime.localeCompare(b.startTime));

        return (
          <div
            key={iso}
            className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 p-3 space-y-2 min-h-[190px]"
          >
            <p className="text-xs font-bold text-center pb-1.5 border-b border-neutral-100 dark:border-neutral-800">
              {formatDisplayDate(iso)}
            </p>

            {list.map((apt) => (
              <button
                key={apt.id}
                type="button"
                onClick={() => onSelect(apt)}
                className={`w-full text-start rounded-lg border px-2.5 py-2 text-xs cursor-pointer ${STATUS_STYLE[apt.status]}`}
              >
                <p className="font-bold">{apt.startTime}</p>
                <p className="truncate font-medium text-neutral-900 dark:text-white">
                  {apt.name}
                </p>
              </button>
            ))}
          </div>
        );
      })}
    </div>
  );
}