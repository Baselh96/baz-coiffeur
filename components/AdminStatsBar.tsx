// src/components/AdminStatsBar.tsx
"use client";

import React from "react";
import { CalendarCheck, CheckCircle2, Clock } from "lucide-react";

interface AdminStatsBarProps {
  selectedDateCount: number;
  bookedCount: number;
  completedCount: number;
  selectedDateLabel: string;
}

export function AdminStatsBar({
  selectedDateCount,
  bookedCount,
  completedCount,
  selectedDateLabel,
}: AdminStatsBarProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
      <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/60 p-4 flex items-center justify-between">
        <div>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            Termine ({selectedDateLabel})
          </p>
          <p className="text-2xl font-bold mt-0.5">{selectedDateCount}</p>
        </div>
        <span className="h-10 w-10 rounded-xl bg-gold-custom/15 text-gold-custom flex items-center justify-center">
          <CalendarCheck className="w-5 h-5" />
        </span>
      </div>

      <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/60 p-4 flex items-center justify-between">
        <div>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            Offen / Gebucht
          </p>
          <p className="text-2xl font-bold text-gold-custom mt-0.5">
            {bookedCount}
          </p>
        </div>
        <span className="h-10 w-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
          <Clock className="w-5 h-5" />
        </span>
      </div>

      <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/60 p-4 flex items-center justify-between">
        <div>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            Erledigt
          </p>
          <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
            {completedCount}
          </p>
        </div>
        <span className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
          <CheckCircle2 className="w-5 h-5" />
        </span>
      </div>
    </div>
  );
}