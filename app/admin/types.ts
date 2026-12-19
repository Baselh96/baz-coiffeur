// src/components/admin/types.ts
import { getNextAvailableDate, getSlotsForDate, SALON_SERVICES } from "@/app/termin/types";

export type AppointmentStatus = "booked" | "completed" | "cancelled";

export interface AdminAppointment {
  id: string;
  date: string;       // "YYYY-MM-DD"
  time: string;       // "HH:mm"
  name: string;
  phone?: string;
  service?: string;
  notes?: string;
  status: AppointmentStatus;
}

export { getNextAvailableDate, getSlotsForDate, SALON_SERVICES };

export function addDaysToIso(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  date.setDate(date.getDate() + days);
  const yy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${yy}-${mm}-${dd}`;
}

export function createInitialAdminMockAppointments(): AdminAppointment[] {
  const today = getNextAvailableDate();
  const tomorrow = addDaysToIso(today, 1);

  return [
    {
      id: "apt-1",
      date: today,
      time: "09:30",
      name: "Lukas Meier",
      phone: "+41 79 412 33 10",
      service: "Herrenhaarschnitt & Bart",
      notes: "Seiten 3 mm, oben leicht kürzen",
      status: "completed",
    },
    {
      id: "apt-2",
      date: today,
      time: "11:00",
      name: "Samira Haddad",
      phone: "+41 76 501 88 24",
      service: "Damenhaarschnitt & Föhnen",
      status: "booked",
    },
    {
      id: "apt-3",
      date: today,
      time: "14:30",
      name: "Tariq Al-Mansoor",
      phone: "+41 78 900 12 45",
      service: "Bartpflege & Rasur",
      notes: "Konturen sauber ausrasieren",
      status: "booked",
    },
    {
      id: "apt-4",
      date: today,
      time: "16:00",
      name: "Nina Keller",
      status: "booked",
    },
    {
      id: "apt-5",
      date: tomorrow,
      time: "10:00",
      name: "Marco Bernasconi",
      phone: "+41 79 234 56 78",
      service: "Herrenhaarschnitt",
      status: "booked",
    },
  ];
}