// src/components/BookingWorkspace.tsx
"use client";

import React, { useMemo, useState } from "react";
import { useLanguage } from "@/components/LanguageContext";
import { BookingCalendarSection } from "./BookingCalendarSection";
import { BookingFormSection } from "./BookingFormSection";
import { Locale } from "@/data/translations";
import { createInitialMockBookings, getNextAvailableDate, MockBooking } from "@/app/termin/types";


export function BookingWorkspace() {
  const languageContext = useLanguage() as { locale?: Locale } | undefined;
  const lang: Locale =
    languageContext?.locale && ["de", "en", "ar"].includes(languageContext.locale)
      ? languageContext.locale
      : "de";
  const isRtl = lang === "ar";

  const initialDate = useMemo(() => getNextAvailableDate(), []);
  const [bookings, setBookings] = useState<MockBooking[]>(() =>
    createInitialMockBookings(initialDate)
  );
  const [selectedDate, setSelectedDate] = useState<string>(initialDate);
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [confirmedBooking, setConfirmedBooking] = useState<MockBooking | null>(
    null
  );

  const bookedTimes = useMemo(() => {
    return new Set(
      bookings.filter((b) => b.date === selectedDate).map((b) => b.time)
    );
  }, [bookings, selectedDate]);

  const handleSelectDate = (iso: string) => {
    setSelectedDate(iso);
    setSelectedTime("");
  };

  const handleCreateBooking = (
    details: Omit<MockBooking, "date" | "time">
  ): boolean => {
    if (!selectedDate || !selectedTime) return false;

    const entry: MockBooking = {
      date: selectedDate,
      time: selectedTime,
      ...details,
    };

    setBookings((prev) => [...prev, entry]);
    setConfirmedBooking(entry);
    return true;
  };

  const handleResetBooking = () => {
    setConfirmedBooking(null);
    setSelectedTime("");
  };

  return (
    <section
      dir={isRtl ? "rtl" : "ltr"}
      className="pb-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto"
    >
      {confirmedBooking ? (
        <BookingFormSection
          lang={lang}
          selectedDate={selectedDate}
          selectedTime={selectedTime}
          confirmedBooking={confirmedBooking}
          onCreateBooking={handleCreateBooking}
          onResetBooking={handleResetBooking}
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7">
            <BookingCalendarSection
              lang={lang}
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              bookedTimes={bookedTimes}
              onSelectDate={handleSelectDate}
              onSelectTime={setSelectedTime}
            />
          </div>

          <div className="lg:col-span-5">
            <BookingFormSection
              lang={lang}
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              confirmedBooking={null}
              onCreateBooking={handleCreateBooking}
              onResetBooking={handleResetBooking}
            />
          </div>
        </div>
      )}
    </section>
  );
}