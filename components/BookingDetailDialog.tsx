"use client";

import { X } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { formatDisplayDate } from "@/services/calenderService";
import { AppointmentDto } from "@/backend/models/dto/appointment.dto.model";
import { AppointmentStatus } from "@/backend/models/db/appointment.db.model";

type Props = {
  booking: AppointmentDto;
  isUpdatingStatus?: boolean;
  errorMessage?: string | null;
  onClose: () => void;
  onStatusChange: (id: string, status: AppointmentStatus) => void;
};

const ACTIONS = [
  {
    status: "completed",
    className:
      "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/25",
  },
  {
    status: "cancelled",
    className:
      "bg-red-500/15 text-red-600 dark:text-red-400 hover:bg-red-500/25",
  },
  {
    status: "booked",
    className:
      "bg-amber-500/15 text-amber-600 dark:text-amber-400 hover:bg-amber-500/25",
  },
] as const;

export function BookingDetailDialog({
  booking,
  isUpdatingStatus,
  errorMessage,
  onClose,
  onStatusChange,
}: Props) {
  const { t } = useLanguage();

  const rows = [
    {
      label: t("admin.detail.status"),
      value: t(`admin.status.${booking.status}`),
      bold: true,
    },
    {
      label: t("admin.detail.area"),
      value: t(`admin.chair.${booking.chairGroup}`),
    },
    { label: t("admin.detail.services"), value: booking.serviceSummary },
    { label: t("admin.detail.email"), value: booking.email },
    ...(booking.phone
      ? [{ label: t("admin.detail.phone"), value: booking.phone }]
      : []),
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
      <div className="w-full max-w-md rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 space-y-4 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold text-gold-custom">
              {formatDisplayDate(booking.date)} · {booking.startTime}{" "}
              {t("admin.oClock")} ({booking.durationMinutes}{" "}
              {t("admin.minutes")})
            </p>
            <h2 className="text-xl font-bold mt-0.5">{booking.name}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("admin.close")}
            className="h-8 w-8 rounded-lg border border-neutral-200 dark:border-neutral-800 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <dl className="space-y-2 text-sm border-y border-neutral-100 dark:border-neutral-800 py-3">
          {rows.map((row) => (
            <div key={row.label} className="flex justify-between gap-4">
              <dt className="text-neutral-500">{row.label}</dt>
              <dd
                className={`text-end ${row.bold ? "font-semibold" : "font-medium"}`}
              >
                {row.value}
              </dd>
            </div>
          ))}

          {booking.notes && (
            <div>
              <dt className="text-neutral-500 mb-1">
                {t("admin.detail.note")}
              </dt>
              <dd className="rounded-xl bg-neutral-50 dark:bg-neutral-950 p-2.5 text-xs">
                {booking.notes}
              </dd>
            </div>
          )}
        </dl>

        {errorMessage && (
          <p
            role="alert"
            className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs font-medium text-red-600 dark:text-red-400"
          >
            {errorMessage}
          </p>
        )}
        <div className="flex items-center justify-end gap-2">
          {ACTIONS.map(({ status, className }) => (
            <button
              key={status}
              type="button"
              onClick={() => onStatusChange(booking.id, status)}
              className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${className}`}
            >
              {isUpdatingStatus ? "..." : t(`admin.status.${status}`)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
