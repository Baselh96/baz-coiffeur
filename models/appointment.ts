// src/types/appointment.ts
export type AppointmentStatus = "booked" | "completed" | "cancelled";

export interface Appointment {
  id: string;
  date: string;       // "YYYY-MM-DD"
  time: string;       // "HH:mm"
  name: string;       // Pflichtfeld
  phone: string;      // Pflichtfeld
  service?: string;   // Optional
  notes?: string;     // Optional
  status: AppointmentStatus;
  createdAt: string;
}

export const SALON_SERVICES = [
  "Herrenhaarschnitt",
  "Bartpflege & Rasur",
  "Herrenhaarschnitt & Bart",
  "Damenhaarschnitt & Föhnen",
  "Haare färben / Mèches",
  "Kinderhaarschnitt",
  "Augenbrauen (Fadentechnik)",
] as const;

export function getSlotsForDate(dateString: string): string[] {
  const [year, month, day] = dateString.split("-").map(Number);
  if (!year || !month || !day) return [];

  const date = new Date(year, month - 1, day);
  const dayOfWeek = date.getDay(); // 0 = Sonntag, 6 = Samstag

  if (dayOfWeek === 0) return [];

  const endHour = dayOfWeek === 6 ? 18 : 19;
  const slots: string[] = [];

  for (let hour = 9; hour < endHour; hour++) {
    const h = String(hour).padStart(2, "0");
    slots.push(`${h}:00`, `${h}:30`);
  }

  return slots;
}