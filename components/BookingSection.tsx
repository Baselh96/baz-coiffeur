"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Plus,
  Search,
  X,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { CHAIR_CAPACITY, SALON_CATEGORIES, toIsoDate } from "@/services/calenderService";
import { SalonServiceItem, SelectedServiceEntry } from "@/types";
import { Locale } from "@/data/translations";
import { AppointmentDto } from "@/backend/models/dto/appointment.dto.model";
import { ChairGroup } from "@/backend/models/db/appointment.db.model";


function toMin(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function fromMin(total: number): string {
  const h = Math.floor(total / 60);
  const m = total % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function formatDisplayDate(iso: string): string {
  const [y, m, d] = iso.split("-");
  if (!y || !m || !d) return iso;
  return `${d}.${m}.${y}`;
}

function getNextValidDateIso(fromIso: string, direction: 1 | -1, minIso: string): string {
  const [y, m, d] = fromIso.split("-").map(Number);
  const date = new Date(y, m - 1, d);

  for (let i = 0; i < 7; i++) {
    date.setDate(date.getDate() + direction);
    const candidateIso = toIsoDate(date);
    if (direction === -1 && candidateIso < minIso) return fromIso;
    if (date.getDay() !== 0) return candidateIso;
  }
  return fromIso;
}

/**
 * 30-Minuten-Raster als Default + exakte Endzeiten bestehender Buchungen
 * (z. B. 10:15 nach 10:00 + 15 Min., 11:40 nach 11:00 + 40 Min.).
 * Berücksichtigt:
 * - Max. 10 Min. Toleranz nach Salon-Schluss (Mo-Fr 19:10, Sa 18:10)
 * - Stuhl-Kapazität über die komplette Termindauer [start, start + totalMinutes)
 * - Vergangene Zeiten am heutigen Tag
 */
function buildTimeSlotsForDay(params: {
  dateIso: string;
  todayIso: string;
  nowMinutes: number;
  totalMinutes: number;
  chairGroup: ChairGroup;
  bookings: AppointmentDto[];
}): Array<{ time: string; disabled: boolean; reason?: "past" | "full" }> {
  const { dateIso, todayIso, nowMinutes, totalMinutes, chairGroup, bookings } = params;
  const [y, m, d] = dateIso.split("-").map(Number);
  if (!y || !m || !d) return [];

  const dayOfWeek = new Date(y, m - 1, d).getDay();
  if (dayOfWeek === 0) return [];

  const openMin = 9 * 60;
  const closeMin = (dayOfWeek === 6 ? 18 : 19) * 60;
  const maxEndMin = closeMin + 10;

  const relevantBookings = bookings.filter(
    (b) => b.date === dateIso && b.status === "booked" && b.chairGroup === chairGroup
  );

  // 1. Default: 30-Minuten-Raster
  const candidateMins = new Set<number>();
  for (let t = openMin; t + totalMinutes <= maxEndMin; t += 30) {
    candidateMins.add(t);
  }

  // 2. Exakte Endzeiten einfügen, falls ein Termin nicht auf einem 30er-Slot endet
  for (const b of relevantBookings) {
    const bEnd = toMin(b.startTime) + b.durationMinutes;
    if (bEnd % 30 !== 0 && bEnd >= openMin && bEnd + totalMinutes <= maxEndMin) {
      candidateMins.add(bEnd);
    }
  }

  const cap = CHAIR_CAPACITY[chairGroup];
  const sorted = Array.from(candidateMins).sort((a, b) => a - b);

  return sorted.map((start) => {
    const end = start + totalMinutes;
    const isPast = dateIso < todayIso || (dateIso === todayIso && start <= nowMinutes);

    const relevantIntervals = relevantBookings
      .map((b) => ({
        start: toMin(b.startTime),
        end: toMin(b.startTime) + b.durationMinutes,
      }))
      .filter((iv) => start < iv.end && end > iv.start);

    let isFull = false;
    if (relevantIntervals.length >= cap) {
      const checkPoints = new Set<number>([start]);
      for (const iv of relevantIntervals) {
        if (iv.start > start && iv.start < end) checkPoints.add(iv.start);
      }

      for (const pt of checkPoints) {
        const concurrent = relevantIntervals.filter(
          (iv) => pt >= iv.start && pt < iv.end
        ).length;
        if (concurrent >= cap) {
          isFull = true;
          break;
        }
      }
    }

    return {
      time: fromMin(start),
      disabled: isPast || isFull,
      reason: isPast ? "past" : isFull ? "full" : undefined,
    };
  });
}

type BookingStep = 1 | 2 | 3;

export function BookingSection() {
  const ctx = useLanguage() as { locale?: Locale } | undefined;
  const lang: Locale =
    ctx?.locale && ["de", "en", "ar"].includes(ctx.locale) ? ctx.locale : "de";
  const isRtl = lang === "ar";

  const dateInputRef = useRef<HTMLInputElement>(null);

  const { todayIso, nowMinutes } = useMemo(() => {
    const now = new Date();
    const minutes = now.getHours() * 60 + now.getMinutes();
    if (now.getDay() === 0) {
      const nextMon = new Date(now);
      nextMon.setDate(now.getDate() + 1);
      return { todayIso: toIsoDate(nextMon), nowMinutes: -1 };
    }
    return { todayIso: toIsoDate(now), nowMinutes: minutes };
  }, []);

  const [step, setStep] = useState<BookingStep>(1);
  // Beispiel-Buchungen für schnelles Testen der Lückenlogik (10:15 & 11:40)
  const [bookings, setBookings] = useState<AppointmentDto[]>([
    {
      id: "seed-1",
      date: todayIso,
      startTime: "10:00",
      durationMinutes: 15,
      chairGroup: "men",
      name: "Lukas Meier",
      email: "lukas@example.ch",
      serviceSummary: "Herren – Rasur (15 Min.)",
      status: "booked",
    },
    {
      id: "seed-2",
      date: todayIso,
      startTime: "10:00",
      durationMinutes: 30,
      chairGroup: "men",
      name: "Omar Al-Ali",
      email: "omar@example.ch",
      serviceSummary: "Herren – Waschen, Schneiden & Föhnen (30 Min.)",
      status: "booked",
    },
    {
      id: "seed-3",
      date: todayIso,
      startTime: "11:00",
      durationMinutes: 40,
      chairGroup: "women",
      name: "Samira Haddad",
      email: "samira@example.ch",
      serviceSummary: "Damen – Waschen, Schneiden & Föhnen (40 Min.)",
      status: "booked",
    },
  ]);

  const [openCats, setOpenCats] = useState<Record<string, boolean>>({});
  const [selectedServices, setSelectedServices] = useState<SelectedServiceEntry[]>([]);
  const [selectedDate, setSelectedDate] = useState(todayIso);
  const [selectedTime, setSelectedTime] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [confirmed, setConfirmed] = useState<AppointmentDto | null>(null);
  const [error, setError] = useState("");

  const totalMinutes = useMemo(
    () => selectedServices.reduce((acc, s) => acc + s.minutes, 0) || 30,
    [selectedServices]
  );

  const chairGroup: ChairGroup = useMemo(() => {
    if (selectedServices.some((s) => s.chairGroup === "women")) return "women";
    if (selectedServices.some((s) => s.chairGroup === "kids")) return "kids";
    return "men";
  }, [selectedServices]);

  const timeSlots = useMemo(
    () =>
      buildTimeSlotsForDay({
        dateIso: selectedDate,
        todayIso,
        nowMinutes,
        totalMinutes,
        chairGroup,
        bookings,
      }),
    [selectedDate, todayIso, nowMinutes, totalMinutes, chairGroup, bookings]
  );

  const canGoPrevDay = selectedDate > todayIso;

  const openDatePicker = () => {
    const input = dateInputRef.current;
    if (!input) return;
    if (typeof input.showPicker === "function") {
      input.showPicker();
    } else {
      input.focus();
      input.click();
    }
  };

  const selectServiceDuration = (item: SalonServiceItem, durationId: string) => {
    setSelectedServices((prev) => {
      const existing = prev.find((s) => s.serviceId === item.id);
      if (existing && existing.durationId === durationId) {
        return prev.filter((s) => s.serviceId !== item.id);
      }
      const dur = item.durations.find((d) => d.id === durationId);
      if (!dur) return prev;
      const next: SelectedServiceEntry = {
        serviceId: item.id,
        durationId: dur.id,
        minutes: dur.minutes,
        chairGroup: item.chairGroup,
      };
      return existing
        ? prev.map((s) => (s.serviceId === item.id ? next : s))
        : [...prev, next];
    });
    setSelectedTime("");
    setError("");
  };

  const removeService = (serviceId: string) => {
    setSelectedServices((prev) => prev.filter((s) => s.serviceId !== serviceId));
    setSelectedTime("");
  };

  const getServiceSummary = () =>
    selectedServices
      .map((s) => {
        for (const c of SALON_CATEGORIES) {
          const found = c.items.find((i) => i.id === s.serviceId);
          if (found) {
            const dur = found.durations.find((d) => d.id === s.durationId);
            return `${found.name[lang]} (${dur?.label[lang] ?? `${s.minutes} Min.`})`;
          }
        }
        return "";
      })
      .filter(Boolean)
      .join(", ");

  const handleGoToStep2 = () => {
    setError("");
    if (selectedServices.length === 0) {
      setError(
        lang === "ar"
          ? "يرجى اختيار خدمة واحدة على الأقل."
          : lang === "en"
          ? "Please select at least one service."
          : "Bitte wählen Sie mindestens einen Service aus."
      );
      return;
    }
    if (!selectedDate || !selectedTime) {
      setError(
        lang === "ar"
          ? "يرجى اختيار التاريخ والوقت."
          : lang === "en"
          ? "Please choose a date and time."
          : "Bitte wählen Sie ein Datum und eine Uhrzeit."
      );
      return;
    }
    setStep(2);
  };

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name.trim() || !email.trim()) {
      setError(
        lang === "ar"
          ? "يرجى إدخال الاسم والبريد الإلكتروني."
          : lang === "en"
          ? "Please enter your name and email."
          : "Bitte geben Sie Ihren Namen und Ihre E-Mail-Adresse an."
      );
      return;
    }

    const record: AppointmentDto = {
      id: `apt-${Date.now()}`,
      date: selectedDate,
      startTime: selectedTime,
      durationMinutes: totalMinutes,
      chairGroup,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim() || undefined,
      serviceSummary: getServiceSummary(),
      notes: notes.trim() || undefined,
      status: "booked",
    };

    setBookings((prev) => [...prev, record]);
    setConfirmed(record);
    setStep(3);
  };

  const handleReset = () => {
    setStep(1);
    setConfirmed(null);
    setSelectedServices([]);
    setSelectedTime("");
    setName("");
    setEmail("");
    setPhone("");
    setNotes("");
    setError("");
  };

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="py-12 px-4 max-w-6xl mx-auto"
    >
      {/* Kopfbereich + Link zu "Meine Termine" */}
      {/* <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {lang === "ar" ? "حجز موعد" : lang === "en" ? "Book Appointment" : "Termin buchen"}
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            {lang === "ar"
              ? "اختر الخدمات والوقت ثم أدخل بياناتك."
              : lang === "en"
              ? "Choose services and time, then enter your details."
              : "Wählen Sie Services & Zeit und geben Sie anschließend Ihre Daten ein."}
          </p>
        </div>

        <Link
          href="/meine-termine"
          className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 hover:border-gold-custom text-xs font-semibold transition-colors"
        >
          <Search className="w-3.5 h-3.5 text-gold-custom" />
          <span>
            {lang === "ar" ? "مواعيدي / إلغاء" : lang === "en" ? "My Appointments" : "Meine Termine"}
          </span>
        </Link>
      </div> */}
      {/* Zentrierte Hauptüberschrift & Untertitel wie bei ContactContent */}
      {/* <div className="text-center mb-12 space-y-2">
        <h1 className="text-4xl font-bold text-center text-gold-custom">
          {lang === "ar"
            ? "حجز موعد"
            : lang === "en"
            ? "Book Appointment"
            : "Termin buchen"}
        </h1>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          {lang === "ar"
            ? "اختر الخدمات والوقت ثم أدخل بياناتك."
            : lang === "en"
            ? "Choose services and time, then enter your details."
            : "Wählen Sie Services & Zeit und geben Sie anschließend Ihre Daten ein."}
        </p>

        <div className="pt-2 flex justify-center">
          <Link
            href="/meine-termine"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 hover:border-gold-custom text-xs font-semibold transition-colors"
          >
            <Search className="w-3.5 h-3.5 text-gold-custom" />
            <span>
              {lang === "ar"
                ? "مواعيدي / إلغاء"
                : lang === "en"
                ? "My Appointments"
                : "Meine Termine"}
            </span>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 max-w-2xl mx-auto mb-8">
        {[
          { num: 1, label: lang === "ar" ? "الخدمات والوقت" : lang === "en" ? "Services & Time" : "1. Services & Zeit" },
          { num: 2, label: lang === "ar" ? "بياناتك" : lang === "en" ? "Your Details" : "2. Ihre Daten" },
          { num: 3, label: lang === "ar" ? "تأكيد" : lang === "en" ? "Done" : "3. Bestätigung" },
        ].map((s) => (
          <div
            key={s.num}
            className={`rounded-xl px-3 py-2 text-center text-xs font-semibold border transition-colors ${
              step === s.num
                ? "border-gold-custom bg-gold-custom/15 text-gold-custom"
                : step > s.num
                ? "border-gold-custom/30 bg-gold-custom/5 text-neutral-700 dark:text-neutral-300"
                : "border-neutral-200 dark:border-neutral-800 text-neutral-400"
            }`}
          >
            {s.label}
          </div>
        ))}
      </div> */}

      <div className="text-center mb-10 space-y-2">
        <h1 className="text-4xl font-bold text-center text-gold-custom">
          {lang === "ar"
            ? "حجز موعد"
            : lang === "en"
            ? "Book Appointment"
            : "Termin buchen"}
        </h1>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed">
          {lang === "ar"
            ? "لحجز موعد جديد، اختر الخدمات والوقت المناسب ثم أكمل بياناتك. إذا كنت ترغب في البحث عن موعد حالي أو إلغائه، فانتقل إلى «مواعيدي»."
            : lang === "en"
            ? "To book a new visit, pick your services and time slot, then enter your details. Need to look up or cancel an existing booking? Head to \"My Appointments\"."
            : "Für eine neue Buchung wählen Sie zuerst Services und Uhrzeit und tragen danach Ihre Daten ein. Falls Sie einen bestehenden Termin nachsehen oder absagen möchten, nutzen Sie „Meine Termine“."}
        </p>
      </div>

      {/* Mobile: Button über den Schritten | Desktop: Schritte zentriert, Button rechtsbündig */}
      <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-3 mb-8">
        <div className="hidden sm:block" aria-hidden="true" />

        <div className="order-2 sm:order-1 grid grid-cols-3 gap-2 w-full sm:w-auto sm:min-w-[440px]">
          {[
            {
              num: 1,
              label:
                lang === "ar"
                  ? "1. الخدمات والوقت"
                  : lang === "en"
                  ? "1. Services & Time"
                  : "1. Services & Zeit",
            },
            {
              num: 2,
              label:
                lang === "ar"
                  ? "2. بياناتك"
                  : lang === "en"
                  ? "2. Your Details"
                  : "2. Ihre Daten",
            },
            {
              num: 3,
              label:
                lang === "ar"
                  ? "3. تأكيد"
                  : lang === "en"
                  ? "3. Done"
                  : "3. Bestätigung",
            },
          ].map((s) => (
            <div
              key={s.num}
              className={`rounded-xl px-3 py-2 text-center text-xs font-semibold border transition-colors ${
                step === s.num
                  ? "border-gold-custom bg-gold-custom/15 text-gold-custom"
                  : step > s.num
                  ? "border-gold-custom/30 bg-gold-custom/5 text-neutral-700 dark:text-neutral-300"
                  : "border-neutral-200 dark:border-neutral-800 text-neutral-400"
              }`}
            >
              {s.label}
            </div>
          ))}
        </div>

        <div className="order-1 sm:order-2 flex justify-end w-full sm:w-auto">
          <Link
            href="/meine-termine"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto shrink-0 px-4 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 hover:border-gold-custom bg-white dark:bg-neutral-900 text-xs font-semibold transition-colors"
          >
            <Search className="w-3.5 h-3.5 text-gold-custom" />
            <span>
              {lang === "ar"
                ? "مواعيدي"
                : lang === "en"
                ? "My Appointments"
                : "Meine Termine"}
            </span>
          </Link>
        </div>
      </div>

      {/* ================= SCHRITT 1: Services links, Kalender rechts ================= */}
      {step === 1 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Linke Spalte: Ausgewählte Services (vertikal) + Akkordeon */}
          <div className="lg:col-span-7 space-y-6">
            {selectedServices.length > 0 && (
              <div className="rounded-2xl border border-gold-custom/30 bg-gold-custom/5 p-4 space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-gold-custom">
                    {selectedServices.length}{" "}
                    {lang === "ar" ? "خدمة مختارة" : lang === "en" ? "selected" : "ausgewählt"}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-gold-custom" />
                    {totalMinutes} Min.
                  </span>
                </div>

                <ul className="space-y-2">
                  {selectedServices.map((entry) => {
                    const item = SALON_CATEGORIES.flatMap((c) => c.items).find(
                      (i) => i.id === entry.serviceId
                    );
                    if (!item) return null;
                    const dur = item.durations.find((d) => d.id === entry.durationId);

                    return (
                      <li
                        key={entry.serviceId}
                        className="flex items-center justify-between gap-3 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 px-3.5 py-2.5 text-sm"
                      >
                        <div className="min-w-0">
                          <p className="font-medium truncate">{item.name[lang]}</p>
                          <p className="text-xs text-neutral-500 dark:text-neutral-400">
                            {dur?.label[lang] ?? `${entry.minutes} Min.`}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeService(entry.serviceId)}
                          className="shrink-0 h-7 w-7 rounded-lg flex items-center justify-center text-neutral-400 hover:text-red-500 hover:bg-red-500/10 transition-colors cursor-pointer"
                          aria-label="Service entfernen"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            <div className="space-y-2.5">
              {SALON_CATEGORIES.map((cat) => {
                const isOpen = !!openCats[cat.id];
                return (
                  <div
                    key={cat.id}
                    className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/60 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenCats((p) => ({ ...p, [cat.id]: !p[cat.id] }))}
                      className="w-full px-4 py-3.5 flex items-center justify-between text-start text-sm font-semibold cursor-pointer"
                    >
                      <span>{cat.title[lang]}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-gold-custom transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="divide-y divide-neutral-200/60 dark:divide-neutral-800 border-t border-neutral-200/60 dark:border-neutral-800">
                        {cat.items.map((item) => {
                          const sel = selectedServices.find((s) => s.serviceId === item.id);
                          const hasMultiple = item.durations.length > 1;

                          if (!hasMultiple) {
                            const singleDur = item.durations[0];
                            const isSelected = sel?.durationId === singleDur.id;
                            return (
                              <div
                                key={item.id}
                                className="p-3.5 bg-white dark:bg-neutral-950/60 flex items-center justify-between gap-3"
                              >
                                <div>
                                  <p className="text-sm font-medium">{item.name[lang]}</p>
                                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                                    {singleDur.label[lang]}
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => selectServiceDuration(item, singleDur.id)}
                                  className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                                    isSelected
                                      ? "bg-gold-custom text-black"
                                      : "border border-neutral-300 dark:border-neutral-700 hover:border-gold-custom"
                                  }`}
                                >
                                  {isSelected ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                                  <span>{isSelected ? "Gewählt" : "Wählen"}</span>
                                </button>
                              </div>
                            );
                          }

                          return (
                            <div
                              key={item.id}
                              className="p-3.5 bg-white dark:bg-neutral-950/60 space-y-2.5"
                            >
                              <p className="text-sm font-medium">{item.name[lang]}</p>
                              <div className="space-y-1.5">
                                {item.durations.map((dur) => {
                                  const isSelected = sel?.durationId === dur.id;
                                  return (
                                    <div
                                      key={dur.id}
                                      className="flex items-center justify-between gap-3 rounded-xl border border-neutral-100 dark:border-neutral-800/80 bg-neutral-50/70 dark:bg-neutral-900/50 px-3 py-2"
                                    >
                                      <span className="text-xs font-medium text-neutral-700 dark:text-neutral-300">
                                        {dur.label[lang]}
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() => selectServiceDuration(item, dur.id)}
                                        className={`shrink-0 px-3 py-1 rounded-lg text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                                          isSelected
                                            ? "bg-gold-custom text-black"
                                            : "border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 hover:border-gold-custom"
                                        }`}
                                      >
                                        {isSelected ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                                        <span>{isSelected ? "Gewählt" : "Wählen"}</span>
                                      </button>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Rechte Spalte: Datums-Steuerung & Startzeiten */}
          <div className="lg:col-span-5 lg:sticky lg:top-6 space-y-5">
            <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/60 p-5 space-y-5">
              <div className="flex items-center justify-between gap-2 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 p-1.5 relative">
                <button
                  type="button"
                  disabled={!canGoPrevDay}
                  onClick={() => {
                    setSelectedDate(getNextValidDateIso(selectedDate, -1, todayIso));
                    setSelectedTime("");
                  }}
                  aria-label="Vorheriger Tag"
                  className="h-9 w-9 rounded-lg flex items-center justify-center hover:bg-neutral-100 dark:hover:bg-neutral-800 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors"
                >
                  {isRtl ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                </button>

                <button
                  type="button"
                  onClick={openDatePicker}
                  className="flex-1 py-1.5 px-3 rounded-lg text-sm font-bold hover:text-gold-custom transition-colors cursor-pointer text-center"
                >
                  {formatDisplayDate(selectedDate)}
                </button>

                <input
                  ref={dateInputRef}
                  type="date"
                  min={todayIso}
                  value={selectedDate}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (!val || val < todayIso) return;
                    const [yy, mm, dd] = val.split("-").map(Number);
                    if (new Date(yy, mm - 1, dd).getDay() === 0) {
                      setError("Sonntags geschlossen – bitte einen anderen Tag wählen.");
                      return;
                    }
                    setError("");
                    setSelectedDate(val);
                    setSelectedTime("");
                  }}
                  className="sr-only"
                  tabIndex={-1}
                  aria-hidden="true"
                />

                <button
                  type="button"
                  onClick={() => {
                    setSelectedDate(getNextValidDateIso(selectedDate, 1, todayIso));
                    setSelectedTime("");
                  }}
                  aria-label="Nächster Tag"
                  className="h-9 w-9 rounded-lg flex items-center justify-center hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer transition-colors"
                >
                  {isRtl ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
                  <span>Verfügbare Startzeiten</span>
                  <span className="font-semibold text-gold-custom">{totalMinutes} Min.</span>
                </div>

                {timeSlots.length === 0 ? (
                  <p className="text-xs text-neutral-500 py-4 text-center">
                    Keine passenden freien Zeiten an diesem Tag.
                  </p>
                ) : (
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-[340px] overflow-y-auto pr-1">
                    {timeSlots.map((slot) => {
                      const active = selectedTime === slot.time;
                      return (
                        <button
                          key={slot.time}
                          type="button"
                          disabled={slot.disabled}
                          onClick={() => {
                            setSelectedTime(slot.time);
                            setError("");
                          }}
                          className={`py-2 rounded-xl text-xs font-medium border transition-colors ${
                            slot.disabled
                              ? "border-neutral-200 dark:border-neutral-800 text-neutral-400 dark:text-neutral-600 line-through opacity-50 cursor-not-allowed"
                              : active
                              ? "border-gold-custom bg-gold-custom text-black font-bold cursor-pointer"
                              : "border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 hover:border-gold-custom cursor-pointer"
                          }`}
                        >
                          {slot.time}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {error && <p className="text-xs text-red-500">{error}</p>}

              <button
                type="button"
                onClick={handleGoToStep2}
                className="w-full py-3.5 px-5 rounded-xl bg-gold-custom hover:bg-neutral-900 hover:text-white dark:hover:bg-white dark:hover:text-black text-black font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>
                  {lang === "ar"
                    ? "التالي: إدخال البيانات"
                    : lang === "en"
                    ? "Next: Your Details"
                    : "Weiter zu Ihren Daten"}
                </span>
                {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= SCHRITT 2: Kundendaten ================= */}
      {step === 2 && (
        <form
          onSubmit={handleBook}
          className="max-w-2xl mx-auto rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/60 p-6 space-y-5"
        >
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-bold">
              {lang === "ar" ? "بياناتك" : lang === "en" ? "Your Details" : "Ihre Daten"}
            </h2>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-500 hover:text-gold-custom cursor-pointer"
            >
              {isRtl ? <ArrowRight className="w-3.5 h-3.5" /> : <ArrowLeft className="w-3.5 h-3.5" />}
              <span>{lang === "ar" ? "رجوع" : lang === "en" ? "Back" : "Zurück"}</span>
            </button>
          </div>

          <div className="rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 p-4 text-sm space-y-1">
            <p className="font-bold text-gold-custom">
              {formatDisplayDate(selectedDate)} · {selectedTime} Uhr ({totalMinutes} Min.)
            </p>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              {getServiceSummary()}
            </p>
          </div>

          <div className="space-y-3.5">
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={lang === "ar" ? "الاسم الكامل *" : lang === "en" ? "Full name *" : "Name *"}
              className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-custom"
            />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={lang === "ar" ? "البريد الإلكتروني *" : "E-Mail *"}
              className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-custom"
            />
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={
                lang === "ar" ? "رقم الهاتف (اختياري)" : lang === "en" ? "Phone (optional)" : "Telefon (optional)"
              }
              className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-custom"
            />
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={lang === "ar" ? "ملاحظات (اختياري)" : lang === "en" ? "Notes (optional)" : "Notiz (optional)"}
              className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 px-3.5 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-gold-custom"
            />
          </div>

          {error && <p className="text-xs text-red-500">{error}</p>}

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-gold-custom hover:bg-neutral-900 hover:text-white dark:hover:bg-white dark:hover:text-black text-black font-bold text-sm transition-colors cursor-pointer"
          >
            {lang === "ar"
              ? "تأكيد حجز الموعد"
              : lang === "en"
              ? "Confirm Appointment"
              : "Termin verbindlich reservieren"}
          </button>
        </form>
      )}

      {/* ================= SCHRITT 3: Erfolgsseite ================= */}
      {step === 3 && confirmed && (
        <div className="max-w-2xl mx-auto rounded-3xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl p-8 sm:p-10 text-center space-y-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-none">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold-custom/15 border border-gold-custom/30 text-gold-custom">
            <Check className="w-8 h-8 stroke-[2.5]" />
          </div>

          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {lang === "ar"
                ? "تم حجز موعدك بنجاح"
                : lang === "en"
                ? "Appointment Confirmed"
                : "Vielen Dank! Ihr Termin ist reserviert."}
            </h2>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              {formatDisplayDate(confirmed.date)} ·{" "}
              <span className="font-semibold text-gold-custom">
                {confirmed.startTime} Uhr
              </span>{" "}
              ({confirmed.durationMinutes} Min.)
            </p>
          </div>

          <div className="max-w-md mx-auto text-start rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 p-4 space-y-2 text-sm">
            <div className="flex justify-between gap-4">
              <span className="text-neutral-400">Name</span>
              <span className="font-medium">{confirmed.name}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-neutral-400">E-Mail</span>
              <span className="font-medium">{confirmed.email}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-neutral-400">Services</span>
              <span className="font-medium text-end">{confirmed.serviceSummary}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="w-full max-w-xs mx-auto py-3 px-5 rounded-xl bg-gold-custom hover:bg-neutral-900 hover:text-white dark:hover:bg-white dark:hover:text-black text-black font-bold text-sm transition-colors cursor-pointer"
          >
            {lang === "ar"
              ? "حجز موعد آخر"
              : lang === "en"
              ? "Book Another Appointment"
              : "Weiteren Termin buchen"}
          </button>
        </div>
      )}
    </div>
  );
}