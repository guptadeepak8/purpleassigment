"use client";

import React, { useMemo, useState } from "react";
import { AlertTriangle, CalendarDays, ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  OCTOBER_BOOKED_CONFLICTS,
  UnavailableRange,
} from "@/data/bookingData";

interface AddUnavailableDaysModalProps {
  open: boolean;
  existingRanges: UnavailableRange[];
  onCancel: () => void;
  onAddRange: (range: UnavailableRange) => void;
}

const WEEKDAY_HEADERS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
// October 2026 starts on Thursday (index 3 in Mon-Sun grid) and has 31 days
const OCT_2026_LEADING_BLANKS = 3;
const OCT_2026_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);

const WEEKDAY_NAMES = ["Thu", "Fri", "Sat", "Sun", "Mon", "Tue", "Wed"];
function formatOctDay(day: number): string {
  const dow = WEEKDAY_NAMES[(day - 1) % 7];
  return `${dow}, Oct ${day}`;
}

export function AddUnavailableDaysModal({
  open,
  existingRanges,
  onCancel,
  onAddRange,
}: AddUnavailableDaysModalProps) {
  const [startDay, setStartDay] = useState<number>(20);
  const [endDay, setEndDay] = useState<number>(22);
  const [note, setNote] = useState("Goa shoot");

  const existingDaySet = useMemo(() => {
    const set = new Set<number>();
    for (const range of existingRanges) {
      for (let d = range.startDay; d <= range.endDay; d++) {
        set.add(d);
      }
    }
    return set;
  }, [existingRanges]);

  const conflicts = useMemo(
    () =>
      OCTOBER_BOOKED_CONFLICTS.filter(
        (c) => c.day >= startDay && c.day <= endDay
      ),
    [startDay, endDay]
  );

  if (!open) return null;

  const handleDayClick = (day: number) => {
    if (day < 12 || existingDaySet.has(day)) return;
    if (day < startDay) {
      setStartDay(day);
    } else if (startDay === endDay) {
      setEndDay(day);
    } else {
      setStartDay(day);
      setEndDay(day);
    }
  };

  const dayCount = endDay - startDay + 1;
  const rangeSummary =
    startDay === endDay
      ? `${formatOctDay(startDay)} · 1 day unavailable`
      : `${formatOctDay(startDay)} – ${formatOctDay(endDay)} · ${dayCount} days unavailable`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const dayRangeLabel =
      startDay === endDay ? `${startDay}` : `${startDay}–${endDay}`;
    onAddRange({
      id: `unavail-${Date.now()}`,
      monthLabel: "OCT",
      dayRangeLabel,
      startDay,
      endDay,
      note: note.trim() || "Unavailable",
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Add unavailable days"
    >
      <div className="w-full max-w-[490px] rounded-[20px] bg-white p-6 shadow-[0_24px_64px_rgba(0,0,0,0.2)] my-auto">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <h2 className="text-[19px] font-bold tracking-[-0.015em] text-[#16151A]">
              Add unavailable days
            </h2>
            <p className="mt-1 text-[12.5px] text-[#71717A]">
              Pick the days you&apos;re not available. No one can book you on
              these days.
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close modal"
            className="p-1 text-[#71717A] hover:text-[#16151A] rounded-md cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Calendar Card */}
          <div className="rounded-[14px] border border-[#E6E6EB] p-4">
            <div className="flex items-center justify-between mb-3">
              <button
                type="button"
                aria-label="Previous month"
                className="p-1 text-[#71717A] hover:text-[#16151A] rounded cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-[13.5px] font-semibold text-[#16151A]">
                October 2026
              </span>
              <button
                type="button"
                aria-label="Next month"
                className="p-1 text-[#71717A] hover:text-[#16151A] rounded cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-7 gap-y-1 text-center">
              {WEEKDAY_HEADERS.map((h) => (
                <span
                  key={h}
                  className="py-1 text-[11px] font-medium text-[#71717A]"
                >
                  {h}
                </span>
              ))}

              {Array.from({ length: OCT_2026_LEADING_BLANKS }).map((_, i) => (
                <span key={`blank-${i}`} />
              ))}

              {OCT_2026_DAYS.map((day) => {
                const isPast = day < 12;
                const isExisting = existingDaySet.has(day);
                const isStartOrEnd = day === startDay || day === endDay;
                const isInBetween = day > startDay && day < endDay;

                return (
                  <button
                    key={day}
                    type="button"
                    disabled={isPast || isExisting}
                    onClick={() => handleDayClick(day)}
                    className={`h-[34px] rounded-[8px] text-[12.5px] font-medium transition-colors ${
                      isStartOrEnd
                        ? "bg-[#16151A] text-white"
                        : isInBetween
                          ? "bg-[#ECEBF0] text-[#16151A]"
                          : isPast || isExisting
                            ? "text-[#B4B4BC] cursor-not-allowed"
                            : "text-[#16151A] hover:bg-[#F3F3F5] cursor-pointer"
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            {existingRanges.length > 0 && (
              <p className="mt-3 text-[11px] text-[#71717A]">
                Oct {existingRanges[0].dayRangeLabel} is already unavailable (
                {existingRanges[0].note})
              </p>
            )}
          </div>

          {/* Selected Range Summary */}
          <div className="flex items-center gap-2 rounded-[10px] bg-[#F5F4F1] px-3.5 py-2.5 text-[12.5px] font-medium text-[#16151A]">
            <CalendarDays className="w-3.5 h-3.5 text-[#52525B]" />
            <span>{rangeSummary}</span>
          </div>

          {/* Optional Note */}
          <div>
            <label
              htmlFor="unavailable-note"
              className="block text-[12.5px] font-semibold text-[#16151A] mb-1.5"
            >
              Note for yourself{" "}
              <span className="font-normal text-[#71717A]">(optional)</span>
            </label>
            <input
              id="unavailable-note"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. Goa shoot, Travelling"
              className="w-full h-[42px] rounded-[10px] border border-[#D4D4D8] px-3.5 text-[13.5px] text-[#16151A] focus:outline-none focus:border-[#16151A] focus:ring-2 focus:ring-[#16151A]/15"
            />
          </div>

          {/* Conflict Warning Banner */}
          {conflicts.length > 0 && (
            <div className="rounded-[12px] border border-[#F6DFBE] bg-[#FDF5E9] p-3.5 text-[12px]">
              <p className="flex items-center gap-1.5 font-semibold text-[#B45309]">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {conflicts.length} booked{" "}
                  {conflicts.length === 1 ? "call falls" : "calls fall"} on
                  these days
                </span>
              </p>
              <ul className="mt-2 space-y-1 text-[#27272A]">
                {conflicts.map((c) => (
                  <li key={c.name}>
                    <span className="font-semibold">{c.name}</span>{" "}
                    <span className="text-[#71717A]">{c.detail}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-[#B45309] leading-relaxed">
                These calls stay booked. If you can&apos;t make one, cancel it
                from Upcoming &mdash; they&apos;ll get your booking link to pick
                another time.
              </p>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-end gap-2.5 pt-1">
            <button
              type="button"
              onClick={onCancel}
              className="h-[40px] px-4 rounded-[10px] border border-[#E4E4E7] bg-white text-[13px] font-medium text-[#16151A] hover:bg-[#F8F8FA] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-[40px] px-5 rounded-[10px] bg-[#16151A] text-[13px] font-medium text-white hover:bg-[#27262E] cursor-pointer"
            >
              Add unavailable days
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
