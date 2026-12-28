// src/components/termin/MyBookingsSection.tsx
"use client";

import React, { useState } from "react";
import { Loader2, Search, Trash2 } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { AppointmentDto } from "@/backend/models/dto/appointment.dto.model";

export function MyBookingsSection() {
  const { t, locale: lang } = useLanguage();
  const isRtl = lang === "ar";
  const [lookupName, setLookupName] = useState("");
  const [lookupEmail, setLookupEmail] = useState("");
  const [results, setResults] = useState<AppointmentDto[] | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = lookupName.trim();
    const trimmedEmail = lookupEmail.trim();
    if (!trimmedName || !trimmedEmail) return;

    setSearchError(null);
    setIsSearching(true);

    try {
      const params = new URLSearchParams({
        name: trimmedName,
        email: trimmedEmail,
      });

      const res = await fetch(`/api/appointments/search?${params.toString()}`, {
        cache: "no-store",
      });

      if (!res.ok) {
        const errBody = await res.json().catch(() => null);
        throw new Error(
          errBody?.error || `Suche fehlgeschlagen (${res.status})`,
        );
      }

      const data: { items?: AppointmentDto[] } | AppointmentDto[] =
        await res.json();
      const matches = Array.isArray(data) ? data : (data.items ?? []);
      setResults(matches);
    } catch (err) {
      setResults(null);
      setSearchError(
        err instanceof Error
          ? err.message
          : "Termine konnten nicht geladen werden.",
      );
    } finally {
      setIsSearching(false);
    }
  };

 const handleCancel = async (id: string) => {
    setSearchError(null);
    setCancellingId(id);

    try {
      const res = await fetch(
        `/api/appointments/${encodeURIComponent(id)}/cancel`,
        {
          method: "POST",
          cache: "no-store",
        },
      );

      if (!res.ok) {
        const errBody = await res.json().catch(() => null);
        throw new Error(
          errBody?.error || `Stornierung fehlgeschlagen (${res.status})`,
        );
      }

      setResults((prev) => (prev ? prev.filter((b) => b.id !== id) : null));
    } catch (err) {
      setSearchError(
        err instanceof Error
          ? err.message
          : "Termin konnte nicht storniert werden.",
      );
    } finally {
      setCancellingId(null);
    }
  };

  return (
    <div dir={isRtl ? "rtl" : "ltr"} className="py-12 px-4 max-w-6xl mx-auto">
      <div className="text-center mb-12 space-y-2">
        <h1 className="text-4xl font-bold text-center text-gold-custom">
          {t("myBookings.title")}
        </h1>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          {t("myBookings.subtitle")}
        </p>
      </div>

      <form
        onSubmit={handleSearch}
        className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/60 p-5 grid grid-cols-1 sm:grid-cols-3 gap-3"
      >
        <input
          type="text"
          required
          disabled={isSearching}
          value={lookupName}
          onChange={(e) => setLookupName(e.target.value)}
          placeholder={t("myBookings.namePlaceholder")}
          className="rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 px-3.5 py-2.5 text-sm disabled:opacity-60"
        />
        <input
          type="email"
          required
          disabled={isSearching}
          value={lookupEmail}
          onChange={(e) => setLookupEmail(e.target.value)}
          placeholder={t("myBookings.emailPlaceholder")}
          className="rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 px-3.5 py-2.5 text-sm disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={isSearching}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold-custom text-black font-bold text-sm py-2.5 cursor-pointer disabled:opacity-60 disabled:pointer-events-none"
        >
          {isSearching ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Search className="w-4 h-4" />
          )}
          <span>{t("myBookings.search")}</span>
        </button>
      </form>

      {searchError && (
        <div
          role="alert"
          className="mt-8 rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-center text-sm text-red-600 dark:text-red-400"
        >
          {searchError}
        </div>
      )}

      {isSearching && results === null && (
        <p className="mt-8 text-center text-sm text-neutral-500">
          {t("myBookings.search")}...
        </p>
      )}

      {results !== null && (
        <div className="mt-8 space-y-3">
          {results.length === 0 ? (
            <p className="py-6 text-center text-sm text-neutral-500">
              {t("myBookings.empty")}
            </p>
          ) : (
            results.map((b) => (
              <div
                key={b.id}
                className="rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <p className="font-bold text-sm">
                    {b.date} ·{" "}
                    <span className="text-gold-custom">
                      {b.startTime}
                      {t("myBookings.clockSuffix")
                        ? ` ${t("myBookings.clockSuffix")}`
                        : ""}
                    </span>{" "}
                    ({b.durationMinutes} {t("myBookings.durationSuffix")})
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    {b.serviceSummary}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={cancellingId === b.id || isSearching}
                  onClick={() => handleCancel(b.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-500/10 text-red-500 text-xs font-semibold hover:bg-red-500/20 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{t("myBookings.cancel")}</span>
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}