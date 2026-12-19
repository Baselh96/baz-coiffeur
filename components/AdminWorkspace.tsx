// src/components/AdminWorkspace.tsx
"use client";

import React, { useMemo, useState } from "react";
import { getNextAvailableDate } from "@/app/termin/types";
import { AdminAppointmentList } from "./AdminAppointmentList";
import { AdminHeader } from "./AdminHeader";
import { AdminNewBookingModal } from "./AdminNewBookingModal";
import { AdminStatsBar } from "./AdminStatsBar";
import {
  AdminAppointment,
  AppointmentStatus,
  createInitialAdminMockAppointments,
} from "@/app/admin/types";

export function AdminWorkspace() {
  const todayIso = useMemo(() => getNextAvailableDate(), []);
  const [appointments, setAppointments] = useState<AdminAppointment[]>(() =>
    createInitialAdminMockAppointments()
  );
  const [dateFilter, setDateFilter] = useState<string>(todayIso);
  const [statusFilter, setStatusFilter] = useState<"ALL" | AppointmentStatus>(
    "ALL"
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  const dateFilteredAppointments = useMemo(() => {
    const base =
      dateFilter === "ALL"
        ? appointments
        : appointments.filter((a) => a.date === dateFilter);

    return [...base].sort((a, b) => {
      if (a.date !== b.date) return a.date.localeCompare(b.date);
      return a.time.localeCompare(b.time);
    });
  }, [appointments, dateFilter]);

  const visibleAppointments = useMemo(() => {
    if (statusFilter === "ALL") return dateFilteredAppointments;
    return dateFilteredAppointments.filter((a) => a.status === statusFilter);
  }, [dateFilteredAppointments, statusFilter]);

  const stats = useMemo(() => {
    const active = dateFilteredAppointments.filter(
      (a) => a.status !== "cancelled"
    );
    return {
      total: active.length,
      booked: active.filter((a) => a.status === "booked").length,
      completed: active.filter((a) => a.status === "completed").length,
    };
  }, [dateFilteredAppointments]);

  const handleUpdateStatus = (id: string, status: AppointmentStatus) => {
    setAppointments((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  };

  const handleCreateAppointment = (
    newApt: Omit<AdminAppointment, "id" | "status">
  ) => {
    setAppointments((prev) => [
      ...prev,
      {
        ...newApt,
        id: `apt-${Date.now()}`,
        status: "booked",
      },
    ]);
  };

  return (
    <>
      <AdminHeader onOpenNewModal={() => setIsModalOpen(true)} />

      <section className="pb-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <AdminStatsBar
          selectedDateCount={stats.total}
          bookedCount={stats.booked}
          completedCount={stats.completed}
          selectedDateLabel={
            dateFilter === "ALL"
              ? "Alle Tage"
              : dateFilter === todayIso
              ? "Heute"
              : dateFilter
          }
        />

        <AdminAppointmentList
          appointments={visibleAppointments}
          dateFilter={dateFilter}
          statusFilter={statusFilter}
          todayIso={todayIso}
          onChangeDateFilter={setDateFilter}
          onChangeStatusFilter={setStatusFilter}
          onUpdateStatus={handleUpdateStatus}
        />
      </section>

      <AdminNewBookingModal
        isOpen={isModalOpen}
        defaultDate={dateFilter === "ALL" ? todayIso : dateFilter}
        existingAppointments={appointments}
        onClose={() => setIsModalOpen(false)}
        onCreate={handleCreateAppointment}
      />
    </>
  );
}