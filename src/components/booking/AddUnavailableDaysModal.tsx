"use client";

import React, { useId, useMemo, useState } from "react";
import {
  AlertTriangle,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { OCTOBER_BOOKED_CONFLICTS } from "@/data/bookingData";
import { formatOctDay } from "@/lib/bookingFormatters";
import { UnavailableRange } from "@/types/booking";
import { DialogOverlay } from "@/components/ui/DialogOverlay";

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

export function AddUnavailableDaysModal({
  open,
  existingRanges,
  onCancel,
  onAddRange,
}: AddUnavailableDaysModalProps) {
  const [startDay, setStartDay] = useState<number>(20);
  const [endDay, setEndDay] = useState<number>(22);
  const [note, setNote] = useState("Goa shoot");
  const titleId = useId();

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
    <DialogOverlay open={open} ariaLabelledBy={titleId} onClose={onCancel}>
      <div className="w-full max-w-[490px] rounded-[20px] bg-white p-6 shadow-[0_24px_64px_rgba(0,0,0,0.2)] my-auto">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <h2
              id={titleId}
              className="text-[19px] font-bold tracking-[-0.015em] text-[#16151A]"
            >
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
            className="p-1 text-[#71717A] hover:text-[#16151A] rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="rounded-[14px] border border-[#E6E6EB] p-4">
            <div className="flex items-center justify-between mb-3">
              <button
                type="button"
                aria-label="Previous month"
                className="p-1 text-[#71717A] hover:text-[#16151A] rounded cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="text-[13.5px] font-semibold text-[#16151A]">
                October 2026
              </span>
              <button
                type="button"
                aria-label="Next month"
                className="p-1 text-[#71717A] hover:text-[#16151A] rounded cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div
              className="grid grid-cols-7 gap-y-1 text-center"
              role="grid"
              aria-label="October 2026 calendar"
            >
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
                const isSingleDay = startDay === endDay && day === startDay;
                const isRangeStart = startDay !== endDay && day === startDay;
                const isRangeEnd = startDay !== endDay && day === endDay;
                const isInBetween = day > startDay && day < endDay;

                const dayClass = isSingleDay
                  ? "bg-[#18171d] text-white rounded-[8px]"
                  : isRangeStart
                    ? "bg-[#18171d] text-white rounded-l-[8px]"
                    : isRangeEnd
                      ? "bg-[#18171d] text-white rounded-r-[8px]"
                      : isInBetween
                        ? "bg-[#e2e0e6] text-[#18171d]"
                        : isPast
                          ? "text-[#bebdc4] rounded-[8px] cursor-not-allowed"
                          : isExisting
                            ? "text-[#8a8a96] rounded-[8px] cursor-not-allowed"
                            : "text-[#18171d] rounded-[8px] hover:bg-[#f5f6f9] cursor-pointer";

                return (
                  <button
                    key={day}
                    type="button"
                    disabled={isPast || isExisting}
                    aria-label={`October ${day}, 2026`}
                    aria-pressed={isSingleDay || isRangeStart || isRangeEnd || isInBetween}
                    onClick={() => handleDayClick(day)}
                    className={`h-[36px] text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#592eff] ${dayClass}`}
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

          <div
            aria-live="polite"
            className="flex items-center gap-2 rounded-[10px] bg-[#f3f2f0] px-[12px] py-[10px] text-[13px] font-semibold text-[#18171d]"
          >
            <CalendarDays
              className="w-3.5 h-3.5 text-[#5f5f69]"
              aria-hidden="true"
            />
            <span>{rangeSummary}</span>
          </div>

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

          {conflicts.length > 0 && (
            <div
              role="status"
              className="rounded-[12px] bg-[#fff4e5] px-[16px] py-[14px] text-[12px]"
            >
              <p className="flex items-center gap-1.5 font-semibold text-[#b06810]">
                <AlertTriangle
                  className="w-3.5 h-3.5 shrink-0"
                  aria-hidden="true"
                />
                <span>
                  {conflicts.length} booked{" "}
                  {conflicts.length === 1 ? "call falls" : "calls fall"} on
                  these days
                </span>
              </p>
              <ul className="mt-2 space-y-1 text-[#353241]">
                {conflicts.map((c) => (
                  <li key={c.name}>
                    <span className="font-semibold">{c.name}</span>{" "}
                    <span className="text-[#6c6c77]">{c.detail}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-[#b06810] leading-relaxed">
                These calls stay booked. If you can&apos;t make one, cancel it
                from Upcoming &mdash; they&apos;ll get your booking link to pick
                another time.
              </p>
            </div>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-1">
            <button
              type="button"
              onClick={onCancel}
              className="h-[40px] px-4 rounded-[10px] border border-[#E4E4E7] bg-white text-[13px] font-medium text-[#16151A] hover:bg-[#F8F8FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-[40px] px-5 rounded-[10px] bg-[#16151A] text-[13px] font-medium text-white hover:bg-[#27262E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] cursor-pointer"
            >
              Add unavailable days
            </button>
          </div>
        </form>
      </div>
    </DialogOverlay>
  );
}
