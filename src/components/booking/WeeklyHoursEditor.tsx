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
      className="rounded-[14px] border border-[#e2e0e6] bg-white p-[24px]"
    >
      <h2
        id="weekly-hours-heading"
        className="text-[16px] font-semibold text-[#18171d]"
      >
        Weekly hours
      </h2>
      <p className="mt-1 text-[13px] text-[#5f5f69] leading-relaxed">
        Set when you&apos;re free. Fans and brands book from these hours
        &mdash; you approve every request. Brand calls follow your AI
        agent&apos;s hours while it&apos;s on.
      </p>

      <div className="mt-[18px] divide-y divide-[#f0eeeb]">
        {weekly.map((dayItem) => {
          const isAdding = addingForDay === dayItem.day;
          const isCopyOpen = copyPopoverDay === dayItem.day;
          const inUseTimes = new Set(
            dayItem.slots.flatMap((slot) => [slot.start, slot.end])
          );

          return (
            <div
              key={dayItem.day}
              className="py-[12px] flex flex-col sm:flex-row sm:items-start justify-between gap-[16px]"
            >
              <div className="flex flex-col sm:flex-row sm:items-start gap-[16px] flex-1 min-w-0">
                <label className="flex items-center gap-3 w-[132px] shrink-0 pt-1 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={dayItem.enabled}
                    onChange={() => onToggleDay(dayItem.day)}
                    className="h-[20px] w-[20px] rounded-[5px] border-[#d8d5cf] accent-[#18171d] cursor-pointer"
                  />
                  <span
                    className={`w-[100px] text-[14px] font-semibold ${
                      dayItem.enabled ? "text-[#18171d]" : "text-[#8a8a96]"
                    }`}
                  >
                    {dayItem.day}
                  </span>
                </label>

                <div className="flex-1 space-y-2">
                  {!dayItem.enabled ? (
                    <p className="text-[13px] text-[#8a8a96] pt-1">
                      Unavailable
                    </p>
                  ) : (
                    <div className="flex flex-wrap items-center gap-2">
                      {dayItem.slots.map((slot) => (
                        <span
                          key={slot.id}
                          className="group inline-flex items-center gap-1.5 rounded-[8px] border border-[#d8d5cf] bg-white px-[12px] py-[7px] text-[13px] font-medium text-[#18171d]"
                        >
                          <span>{formatSlotLabel(slot)}</span>
                          <button
                            type="button"
                            aria-label={`Remove ${formatSlotLabel(slot)} from ${dayItem.day}`}
                            onClick={() => onRemoveSlot(dayItem.day, slot.id)}
                            className="text-[#8a8a96] hover:text-[#d94848] opacity-70 group-hover:opacity-100 cursor-pointer"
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
                          className="inline-flex h-[30px] w-[30px] items-center justify-center rounded-[8px] border border-[#e2e0e6] bg-white text-[#5f5f69] hover:bg-[#f5f6f9] hover:text-[#18171d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#592eff] cursor-pointer"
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
                  className={`text-[12px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#592eff] rounded cursor-pointer ${
                    isCopyOpen
                      ? "text-[#18171d] font-semibold"
                      : "text-[#8a8a96] hover:text-[#18171d]"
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

      <div className="mt-[18px] flex items-start gap-2.5 rounded-[10px] bg-[#f5f6f9] px-[14px] py-[12px] text-[12px] leading-[18px] text-[#353241]">
        <Shield
          className="w-4 h-4 text-[#6c6c77] mt-0.5 shrink-0"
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
