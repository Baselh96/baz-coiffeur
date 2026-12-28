import { Locale } from "@/data/translations";
import { AppointmentStatus, ChairGroup } from "./backend/models/db/appointment.db.model";

export type ViewMode = "cards" | "day" | "week";

export interface ServiceDurationOption {
  id: string;
  minutes: number;
  tier?: "short" | "medium" | "long";
  label: Record<Locale, string>;
}

export interface SalonServiceItem {
  id: string;
  chairGroup: ChairGroup;
  name: Record<Locale, string>;
  durations: ServiceDurationOption[];
}

export interface SalonCategory {
  id: string;
  chairGroup: ChairGroup;
  title: Record<Locale, string>;
  items: SalonServiceItem[];
}

export interface SelectedServiceEntry {
  serviceId: string;
  durationId: string;
  minutes: number;
  chairGroup: ChairGroup;
}

export interface ExistingBookingSlot {
  id: string;
  date: string;          // "YYYY-MM-DD"
  startTime: string;     // "HH:mm"
  durationMinutes: number;
  chairGroup: ChairGroup;
  status: AppointmentStatus;
}