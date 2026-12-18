"use client";

import React, { useMemo, useState } from "react";
import {
  DayAvailability,
  formatSlotLabel,
  slotsMatch,
  WeekdayKey,
} from "@/data/bookingData";

interface CopyHoursPopoverProps {
  sourceDay: DayAvailability;
  allDays: DayAvailability[];
  onClose: () => void;
  onApplyCopy: (targetDays: WeekdayKey[]) => void;
}

const SHORT_DAY: Record<WeekdayKey, string> = {
  Monday: "Mon",
  Tuesday: "Tue",
  Wednesday: "Wed",
  Thursday: "Thu",
  Friday: "Fri",
  Saturday: "Sat",
  Sunday: "Sun",
};

export function CopyHoursPopover({
  sourceDay,
  allDays,
  onClose,
  onApplyCopy,
}: CopyHoursPopoverProps) {
  const otherDays = useMemo(
    () => allDays.filter((d) => d.day !== sourceDay.day),
    [allDays, sourceDay.day]
  );

  const matchingDays = useMemo(
    () =>
      otherDays.filter(
        (d) =>
          d.enabled === sourceDay.enabled &&
          slotsMatch(d.slots, sourceDay.slots)
      ),
    [otherDays, sourceDay]
  );

  const matchingDaySet = useMemo(
    () => new Set(matchingDays.map((d) => d.day)),
    [matchingDays]
  );

  const [selectedDays, setSelectedDays] = useState<WeekdayKey[]>(() => {
    const eligible = otherDays.filter(
      (d) => !matchingDaySet.has(d.day) && d.enabled
    );
    return eligible.map((d) => d.day);
  });

  const toggleDay = (day: WeekdayKey) => {
    if (matchingDaySet.has(day)) return;
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const hoursSummary =
    sourceDay.enabled && sourceDay.slots.length > 0
      ? sourceDay.slots.map(formatSlotLabel).join(", ")
      : "Unavailable";

  const matchingNotice = useMemo(() => {
    if (matchingDays.length === 0) return null;
    const names = matchingDays.map((d) => SHORT_DAY[d.day]);
    const joined =
      names.length === 1
        ? names[0]
        : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
    return `${joined} already have these hours — nothing to copy there.`;
  }, [matchingDays]);

  const ctaLabel =
    selectedDays.length === 1
      ? `Copy to ${selectedDays[0]}`
      : `Copy to ${selectedDays.length} days`;

  return (
    <div
      role="dialog"
      aria-label={`Copy ${sourceDay.day}'s hours`}
      className="absolute right-0 top-9 z-30 w-[290px] rounded-[16px] border border-[#E6E6EB] bg-white p-4 shadow-[0_16px_44px_rgba(0,0,0,0.14)]"
    >
      <p className="text-[13.5px] font-bold text-[#16151A]">
        Copy {sourceDay.day}&apos;s hours to
      </p>
      <p className="mt-0.5 text-[11.5px] text-[#71717A]">{hoursSummary}</p>

      {matchingNotice && (
        <div className="mt-3 rounded-[9px] bg-[#F3F2EE] px-3 py-2 text-[11.5px] text-[#52525B] leading-snug">
          {matchingNotice}
        </div>
      )}

      <div className="mt-3 space-y-2">
        {otherDays.map((dayItem) => {
          const isSame = matchingDaySet.has(dayItem.day);
          const isChecked = isSame || selectedDays.includes(dayItem.day);

          return (
            <label
              key={dayItem.day}
              className={`flex items-center justify-between gap-2 text-[13px] ${
                isSame ? "opacity-55 cursor-not-allowed" : "cursor-pointer"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={isChecked}
                  disabled={isSame}
                  onChange={() => toggleDay(dayItem.day)}
                  className="h-4 w-4 rounded border-[#D4D4D8] accent-[#16151A]"
                />
                <span className="text-[#16151A]">{dayItem.day}</span>
              </span>

              {isSame ? (
                <span className="text-[11px] text-[#71717A]">Same hours</span>
              ) : !dayItem.enabled && sourceDay.enabled ? (
                <span className="text-[11px] text-[#71717A]">Turns it on</span>
              ) : null}
            </label>
          );
        })}
      </div>

      <p className="mt-3 text-[11px] text-[#71717A]">
        Replaces the hours on the days you pick.
      </p>

      <div className="mt-3.5 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="h-[34px] px-3.5 rounded-[8px] border border-[#E4E4E7] bg-white text-[12.5px] font-medium text-[#16151A] hover:bg-[#F8F8FA] cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="button"
          disabled={selectedDays.length === 0}
          onClick={() => onApplyCopy(selectedDays)}
          className="h-[34px] px-3.5 rounded-[8px] bg-[#16151A] text-[12.5px] font-medium text-white hover:bg-[#27262E] disabled:bg-[#E4E4E8] disabled:text-[#9A9AA3] cursor-pointer disabled:cursor-not-allowed"
        >
          {ctaLabel}
        </button>
      </div>
    </div>
  );
}
