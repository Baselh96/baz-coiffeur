// src/components/termin/types.ts

import { Locale } from "@/data/translations";

export interface MockBooking {
  date: string; // "YYYY-MM-DD"
  time: string; // "HH:mm"
  name: string;
  phone?: string;
  service?: string;
  notes?: string;
}

export const SALON_SERVICES: Record<Locale, string[]> = {
  de: [
    "Herrenhaarschnitt",
    "Bartpflege & Rasur",
    "Herrenhaarschnitt & Bart",
    "Damenhaarschnitt & Föhnen",
    "Haare färben / Mèches",
    "Kinderhaarschnitt",
    "Augenbrauen (Fadentechnik)",
  ],
  en: [
    "Men's Haircut",
    "Beard Trim & Shave",
    "Men's Haircut & Beard",
    "Women's Haircut & Blow-Dry",
    "Hair Coloring / Highlights",
    "Kids' Haircut",
    "Eyebrow Threading",
  ],
  ar: [
    "قص شعر رجالي",
    "تشذيب وحلاقة اللحية",
    "قص شعر ولحية للرجال",
    "قص شعر وسشوار للنساء",
    "صبغة وخصل شعر",
    "قص شعر للأطفال",
    "تنظيف الحواجب بالخيط",
  ],
};

export function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getNextAvailableDate(): string {
  const d = new Date();
  if (d.getDay() === 0) {
    d.setDate(d.getDate() + 1);
  }
  return toIsoDate(d);
}

export function getSlotsForDate(dateString: string): string[] {
  const [year, month, day] = dateString.split("-").map(Number);
  if (!year || !month || !day) return [];

  const date = new Date(year, month - 1, day);
  const dayOfWeek = date.getDay(); // 0 = Sonntag, 6 = Samstag

  if (dayOfWeek === 0) return [];

  const endHour = dayOfWeek === 6 ? 18 : 19; // Sa bis 18:00, Mo-Fr bis 19:00
  const slots: string[] = [];

  for (let hour = 9; hour < endHour; hour++) {
    const h = String(hour).padStart(2, "0");
    slots.push(`${h}:00`, `${h}:30`);
  }

  return slots;
}

export function createInitialMockBookings(date: string): MockBooking[] {
  return [
    {
      date,
      time: "10:00",
      name: "Lukas Meier",
      phone: "+41 79 412 33 10",
      service: "Herrenhaarschnitt & Bart",
    },
    {
      date,
      time: "11:30",
      name: "Samira Haddad",
      phone: "+41 76 501 88 24",
      service: "Damenhaarschnitt & Föhnen",
    },
    {
      date,
      time: "15:00",
      name: "Tariq Al-Mansoor",
      phone: "+41 78 900 12 45",
      service: "Bartpflege & Rasur",
    },
  ];
}