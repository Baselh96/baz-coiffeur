// src/components/termin/ServiceAccordionSelector.tsx
"use client";

import React, { useMemo, useState } from "react";
import { Check, ChevronDown, Clock, Plus, X } from "lucide-react";
import { SalonServiceItem, SelectedServiceEntry } from "@/types";
import { findServiceById, SALON_CATEGORIES } from "@/services/calenderService";
import { Locale } from "@/data/translations";
import { ChairGroup } from "@/backend/models/db/appointment.db.model";

interface ServiceAccordionSelectorProps {
  lang: Locale;
  selectedServices: SelectedServiceEntry[];
  onToggleService: (item: SalonServiceItem, durationId?: string) => void;
  onChangeDuration: (serviceId: string, durationId: string) => void;
  onRemoveService: (serviceId: string) => void;
}

const GROUP_TABS: Array<{ id: "all" | ChairGroup; label: Record<Locale, string> }> = [
  { id: "all", label: { de: "Alle", en: "All", ar: "الكل" } },
  { id: "women", label: { de: "Frauen (1 Stuhl)", en: "Women (1 chair)", ar: "نساء (كرسي 1)" } },
  { id: "men", label: { de: "Herren (2 Stühle)", en: "Men (2 chairs)", ar: "رجال (كرسيان)" } },
  { id: "kids", label: { de: "Kinder", en: "Kids", ar: "أطفال" } },
];

export function ServiceAccordionSelector({
  lang,
  selectedServices,
  onToggleService,
  onChangeDuration,
  onRemoveService,
}: ServiceAccordionSelectorProps) {
  const [groupFilter, setGroupFilter] = useState<"all" | ChairGroup>("all");
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>({});

  const filteredCategories = useMemo(() => {
    if (groupFilter === "all") return SALON_CATEGORIES;
    return SALON_CATEGORIES.filter((c) => c.chairGroup === groupFilter);
  }, [groupFilter]);

  const totalMinutes = useMemo(
    () => selectedServices.reduce((sum, s) => sum + s.minutes, 0),
    [selectedServices]
  );

  const toggleCategory = (id: string) => {
    setOpenCategories((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-4">
      {/* Gruppen-Filter */}
      <div className="flex flex-wrap gap-2">
        {GROUP_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setGroupFilter(tab.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              groupFilter === tab.id
                ? "bg-gold-custom text-black"
                : "bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-gold-custom"
            }`}
          >
            {tab.label[lang]}
          </button>
        ))}
      </div>

      {/* Ausgewählte Services (Mehrfachauswahl) */}
      {selectedServices.length > 0 && (
        <div className="rounded-2xl border border-gold-custom/30 bg-gold-custom/5 p-3.5 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-gold-custom">
              {lang === "ar"
                ? "الخدمات المختارة"
                : lang === "en"
                ? "Selected services"
                : "Ausgewählte Services"}
            </span>
            <span className="inline-flex items-center gap-1 text-neutral-700 dark:text-neutral-300">
              <Clock className="w-3.5 h-3.5 text-gold-custom" />
              {totalMinutes} Min.
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {selectedServices.map((entry) => {
              const srv = findServiceById(entry.serviceId);
              if (!srv) return null;
              return (
                <span
                  key={entry.serviceId}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 px-2.5 py-1 text-xs"
                >
                  <span className="font-medium">{srv.name[lang]}</span>
                  <span className="text-neutral-400">({entry.minutes}m)</span>
                  <button
                    type="button"
                    onClick={() => onRemoveService(entry.serviceId)}
                    className="text-neutral-400 hover:text-red-500 cursor-pointer"
                    aria-label="Remove service"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              );
            })}
          </div>
        </div>
      )}

      {/* Akkordeon-Kategorien */}
      <div className="space-y-2.5">
        {filteredCategories.map((cat) => {
          const isOpen = !!openCategories[cat.id];
          return (
            <div
              key={cat.id}
              className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/70 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => toggleCategory(cat.id)}
                className="w-full px-4 py-3.5 flex items-center justify-between text-start text-sm font-semibold hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors cursor-pointer"
              >
                <span>{cat.title[lang]}</span>
                <ChevronDown
                  className={`w-4 h-4 text-gold-custom transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="divide-y divide-neutral-100 dark:divide-neutral-800 border-t border-neutral-100 dark:border-neutral-800">
                  {cat.items.map((item) => {
                    const selected = selectedServices.find(
                      (s) => s.serviceId === item.id
                    );
                    const hasMultipleDurations = item.durations.length > 1;

                    return (
                      <div key={item.id} className="p-3.5 space-y-2.5">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-sm font-medium">{item.name[lang]}</p>
                            {!hasMultipleDurations && (
                              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                                {item.durations[0].label[lang]}
                              </p>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => onToggleService(item)}
                            className={`shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                              selected
                                ? "bg-gold-custom text-black"
                                : "border border-neutral-300 dark:border-neutral-700 hover:border-gold-custom"
                            }`}
                          >
                            {selected ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>
                                  {lang === "ar" ? "محدد" : lang === "en" ? "Selected" : "Gewählt"}
                                </span>
                              </>
                            ) : (
                              <>
                                <Plus className="w-3.5 h-3.5" />
                                <span>
                                  {lang === "ar" ? "اختيار" : lang === "en" ? "Select" : "Wählen"}
                                </span>
                              </>
                            )}
                          </button>
                        </div>

                        {/* Mehrere Dauern (kurz / mittel / lang) */}
                        {hasMultipleDurations && (
                          <div className="flex flex-wrap gap-1.5">
                            {item.durations.map((dur) => {
                              const isDurActive = selected?.durationId === dur.id;
                              return (
                                <button
                                  key={dur.id}
                                  type="button"
                                  onClick={() => {
                                    if (selected) {
                                      onChangeDuration(item.id, dur.id);
                                    } else {
                                      onToggleService(item, dur.id);
                                    }
                                  }}
                                  className={`px-2.5 py-1 rounded-lg text-xs border transition-colors cursor-pointer ${
                                    isDurActive
                                      ? "border-gold-custom bg-gold-custom/15 text-gold-custom font-semibold"
                                      : "border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:border-gold-custom"
                                  }`}
                                >
                                  {dur.label[lang]}
                                </button>
                              );
                            })}
                          </div>
                        )}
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
  );
}