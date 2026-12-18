"use client";

import React, { useState } from "react";
import { Plus, Shield, X } from "lucide-react";
import { DayAvailability, WeekdayKey } from "@/types/booking";
import { formatSlotLabel } from "@/lib/bookingFormatters";
import { CopyHoursPopover } from "@/components/booking/CopyHoursPopover";
import { InlineSlotAdder } from "@/components/booking/InlineSlotAdder";

interface WeeklyHoursEditorProps {
  weekly: DayAvailability[];
  onToggleDay: (day: WeekdayKey) => void;
  onRemoveSlot: (day: WeekdayKey, slotId: string) => void;
  onAddSlot: (day: WeekdayKey, start: string, end: string) => void;
  onCopyHours: (source: DayAvailability, targets: WeekdayKey[]) => void;
}

export function WeeklyHoursEditor({
  weekly,
  onToggleDay,
  onRemoveSlot,
  onAddSlot,
  onCopyHours,
}: WeeklyHoursEditorProps) {
  const [addingForDay, setAddingForDay] = useState<WeekdayKey | null>(null);
  const [copyPopoverDay, setCopyPopoverDay] = useState<WeekdayKey | null>(null);

  return (
    <section
      aria-labelledby="weekly-hours-heading"
      className="rounded-[16px] border border-[#E6E6EB] bg-white p-5 sm:p-6"
    >
      <h2
        id="weekly-hours-heading"
        className="text-[16px] font-bold text-[#16151A]"
      >
        Weekly hours
      </h2>
      <p className="mt-1 text-[12.5px] text-[#6B7280] leading-relaxed">
        Set when you&apos;re free. Fans and brands book from these hours
        &mdash; you approve every request. Brand calls follow your AI
        agent&apos;s hours while it&apos;s on.
      </p>

      <div className="mt-5 divide-y divide-[#EFEFF2]">
        {weekly.map((dayItem) => {
          const isAdding = addingForDay === dayItem.day;
          const isCopyOpen = copyPopoverDay === dayItem.day;
          const inUseTimes = new Set(
            dayItem.slots.flatMap((slot) => [slot.start, slot.end])
          );

          return (
            <div
              key={dayItem.day}
              className="py-3.5 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-start gap-3 flex-1 min-w-0">
                <label className="flex items-center gap-3 w-[124px] shrink-0 pt-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={dayItem.enabled}
                    onChange={() => onToggleDay(dayItem.day)}
                    className="h-4 w-4 rounded border-[#D4D4D8] accent-[#16151A] cursor-pointer"
                  />
                  <span
                    className={`text-[13.5px] font-medium ${
                      dayItem.enabled ? "text-[#16151A]" : "text-[#9A9AA3]"
                    }`}
                  >
                    {dayItem.day}
                  </span>
                </label>

                <div className="flex-1 space-y-2">
                  {!dayItem.enabled ? (
                    <p className="text-[13px] text-[#9A9AA3] pt-1.5">
                      Unavailable
                    </p>
                  ) : (
                    <div className="flex flex-wrap items-center gap-2">
                      {dayItem.slots.map((slot) => (
                        <span
                          key={slot.id}
                          className="group inline-flex items-center gap-1.5 h-[36px] rounded-[9px] border border-[#E4E4E7] bg-white px-3 text-[12.5px] font-medium text-[#16151A]"
                        >
                          <span>{formatSlotLabel(slot)}</span>
                          <button
                            type="button"
                            aria-label={`Remove ${formatSlotLabel(slot)} from ${dayItem.day}`}
                            onClick={() => onRemoveSlot(dayItem.day, slot.id)}
                            className="text-[#A1A1AA] hover:text-[#DC2626] opacity-70 group-hover:opacity-100 cursor-pointer"
                          >
                            <X className="w-3 h-3" aria-hidden="true" />
                          </button>
                        </span>
                      ))}

                      {!isAdding && (
                        <button
                          type="button"
                          aria-label={`Add hours for ${dayItem.day}`}
                          onClick={() => {
                            setAddingForDay(dayItem.day);
                            setCopyPopoverDay(null);
                          }}
                          className="inline-flex h-[36px] w-[36px] items-center justify-center rounded-[9px] border border-[#E4E4E7] bg-white text-[#52525B] hover:bg-[#F4F4F5] hover:text-[#16151A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] cursor-pointer"
                        >
                          <Plus className="w-4 h-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  )}

                  {isAdding && (
                    <InlineSlotAdder
                      inUseTimes={inUseTimes}
                      onConfirm={(start, end) => {
                        onAddSlot(dayItem.day, start, end);
                        setAddingForDay(null);
                      }}
                      onCancel={() => setAddingForDay(null)}
                    />
                  )}
                </div>
              </div>

              <div className="relative self-end sm:self-start pt-1.5">
                <button
                  type="button"
                  aria-haspopup="dialog"
                  aria-expanded={isCopyOpen}
                  onClick={() => {
                    setCopyPopoverDay(isCopyOpen ? null : dayItem.day);
                    setAddingForDay(null);
                  }}
                  className={`text-[12.5px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] rounded cursor-pointer ${
                    isCopyOpen
                      ? "text-[#16151A] font-semibold"
                      : "text-[#71717A] hover:text-[#16151A]"
                  }`}
                >
                  Copy
                </button>

                {isCopyOpen && (
                  <CopyHoursPopover
                    sourceDay={dayItem}
                    allDays={weekly}
                    onClose={() => setCopyPopoverDay(null)}
                    onApplyCopy={(targets) => {
                      onCopyHours(dayItem, targets);
                      setCopyPopoverDay(null);
                    }}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex items-start gap-2.5 rounded-[12px] bg-[#F5F4F1] px-4 py-3 text-[12px] text-[#52525B] leading-relaxed">
        <Shield
          className="w-4 h-4 text-[#71717A] mt-0.5 shrink-0"
          aria-hidden="true"
        />
        <p>
          Changes to your hours only apply to new bookings &mdash; calls already
          booked won&apos;t change. Every request needs your approval, and
          unanswered requests expire after 48h or 2h before the call.
        </p>
      </div>
    </section>
  );
}
