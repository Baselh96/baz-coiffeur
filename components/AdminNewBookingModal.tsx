// src/components/admin/AdminNewBookingModal.tsx
"use client";

import React, { useMemo, useState } from "react";
import { Check, ChevronDown, X } from "lucide-react";
import { getSlotsForDate, SALON_SERVICES } from "@/app/termin/types";
import { AdminAppointment } from "@/app/admin/types";

interface AdminNewBookingModalProps {
  isOpen: boolean;
  defaultDate: string;
  existingAppointments: AdminAppointment[];
  onClose: () => void;
  onCreate: (newApt: Omit<AdminAppointment, "id" | "status">) => void;
}

export function AdminNewBookingModal({
  isOpen,
  defaultDate,
  existingAppointments,
  onClose,
  onCreate,
}: AdminNewBookingModalProps) {
  const [date, setDate] = useState(defaultDate);
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [notes, setNotes] = useState("");
  const [isServiceOpen, setIsServiceOpen] = useState(false);
  const [error, setError] = useState("");

  const availableSlots = useMemo(() => {
    const allSlots = getSlotsForDate(date);
    const bookedForDate = new Set(
      existingAppointments
        .filter((a) => a.date === date && a.status === "booked")
        .map((a) => a.time)
    );
    return allSlots.map((slot) => ({
      slot,
      isBooked: bookedForDate.has(slot),
    }));
  }, [date, existingAppointments]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!date || !time || !name.trim()) {
      setError("Bitte Datum, Uhrzeit und Kundenname ausfüllen.");
      return;
    }

    onCreate({
      date,
      time,
      name: name.trim(),
      phone: phone.trim() || undefined,
      service: service.trim() || undefined,
      notes: notes.trim() || undefined,
    });

    setTime("");
    setName("");
    setPhone("");
    setService("");
    setNotes("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
      <div className="w-full max-w-lg rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-gold-custom">
              Telefon / Walk-in
            </span>
            <h2 className="text-xl font-bold">Neuen Termin eintragen</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-9 w-9 rounded-xl border border-neutral-200 dark:border-neutral-800 flex items-center justify-center hover:border-gold-custom cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Datum */}
          <div>
            <label className="block text-xs font-medium mb-1">Datum *</label>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                setTime("");
              }}
              className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold-custom"
            />
          </div>

          {/* Freie Uhrzeiten */}
          <div>
            <label className="block text-xs font-medium mb-1.5">
              Uhrzeit wählen *
            </label>
            {availableSlots.length === 0 ? (
              <p className="text-xs text-neutral-500">
                Sonntags geschlossen – bitte anderen Tag wählen.
              </p>
            ) : (
              <div className="grid grid-cols-4 gap-2 max-h-36 overflow-y-auto pr-1">
                {availableSlots.map(({ slot, isBooked }) => (
                  <button
                    key={slot}
                    type="button"
                    disabled={isBooked}
                    onClick={() => setTime(slot)}
                    className={`py-1.5 px-2 rounded-lg text-xs font-medium border transition-colors ${
                      isBooked
                        ? "border-neutral-200 dark:border-neutral-800 text-neutral-400 line-through cursor-not-allowed opacity-50"
                        : time === slot
                        ? "border-gold-custom bg-gold-custom text-black font-bold"
                        : "border-neutral-200 dark:border-neutral-800 hover:border-gold-custom cursor-pointer"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Name & Telefon */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium mb-1">
                Kundenname *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Vor- und Nachname"
                className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold-custom"
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">
                Telefon (optional)
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+41 79 000 00 00"
                className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold-custom"
              />
            </div>
          </div>

          {/* Service Dropdown im selben Stil */}
          <div className="relative">
            <label className="block text-xs font-medium mb-1">
              Service (optional)
            </label>
            <button
              type="button"
              onClick={() => setIsServiceOpen(!isServiceOpen)}
              className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 px-3.5 py-2 pe-9 text-sm text-left relative cursor-pointer"
            >
              <span className={service ? "" : "text-neutral-400"}>
                {service || "Keine Auswahl"}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-gold-custom absolute end-3 top-1/2 -translate-y-1/2 transition-transform ${
                  isServiceOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isServiceOpen && (
              <div className="absolute start-0 end-0 mt-1.5 bg-white dark:bg-neutral-900 rounded-2xl py-1.5 shadow-xl border border-black/5 dark:border-white/10 z-50 max-h-48 overflow-y-auto">
                <button
                  type="button"
                  onClick={() => {
                    setService("");
                    setIsServiceOpen(false);
                  }}
                  className="w-full px-3.5 py-2 text-xs flex items-center justify-between hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
                >
                  <span>Keine Auswahl</span>
                  {service === "" && (
                    <Check className="w-3.5 h-3.5 text-gold-custom" />
                  )}
                </button>
                {SALON_SERVICES.de.map((srv) => (
                  <button
                    key={srv}
                    type="button"
                    onClick={() => {
                      setService(srv);
                      setIsServiceOpen(false);
                    }}
                    className="w-full px-3.5 py-2 text-xs flex items-center justify-between hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
                  >
                    <span>{srv}</span>
                    {service === srv && (
                      <Check className="w-3.5 h-3.5 text-gold-custom" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Notiz */}
          <div>
            <label className="block text-xs font-medium mb-1">
              Notiz (optional)
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="z. B. Telefonisch vereinbart..."
              className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold-custom resize-none"
            />
          </div>

          {error && (
            <p className="text-xs text-red-600 dark:text-red-400">{error}</p>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 text-xs font-semibold cursor-pointer"
            >
              Abbrechen
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-gold-custom text-black text-xs font-bold hover:bg-neutral-900 hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer"
            >
              Termin speichern
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}