"use client";

import React, { useRef, useState } from "react";
import { Check, ChevronDown, X } from "lucide-react";
import { TIME_OPTIONS } from "@/data/bookingData";
import { useDismissibleLayer } from "@/hooks/useDismissibleLayer";

interface InlineSlotAdderProps {
  inUseTimes: Set<string>;
  onConfirm: (start: string, end: string) => void;
  onCancel: () => void;
}

const EVENING_START_OPTIONS = TIME_OPTIONS.slice(18);
const EVENING_END_OPTIONS = TIME_OPTIONS.slice(19);

export function InlineSlotAdder({
  inUseTimes,
  onConfirm,
  onCancel,
}: InlineSlotAdderProps) {
  const [start, setStart] = useState("7:00 PM");
  const [end, setEnd] = useState("9:00 PM");
  const [dropdownOpen, setDropdownOpen] = useState(true);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useDismissibleLayer({
    open: dropdownOpen,
    containerRef: dropdownRef,
    onDismiss: () => setDropdownOpen(false),
  });

  return (
    <div className="relative inline-flex flex-wrap items-center gap-2 rounded-[11px] bg-[#F5F4F1] p-1.5">
      <div className="relative" ref={dropdownRef}>
        <button
          type="button"
          aria-haspopup="listbox"
          aria-expanded={dropdownOpen}
          onClick={() => setDropdownOpen((prev) => !prev)}
          className="inline-flex items-center gap-1.5 h-[34px] rounded-[8px] border border-[#16151A] bg-white px-2.5 text-[12.5px] font-medium text-[#16151A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] cursor-pointer"
        >
          <span>{start}</span>
          <ChevronDown className="w-3.5 h-3.5 text-[#71717A]" aria-hidden="true" />
        </button>

        {dropdownOpen && (
          <div
            role="listbox"
            aria-label="Start time"
            className="absolute left-0 top-10 z-30 w-[196px] rounded-[12px] border border-[#E6E6EB] bg-white py-1.5 shadow-[0_14px_36px_rgba(0,0,0,0.14)]"
          >
            <div className="max-h-[190px] overflow-y-auto">
              {EVENING_START_OPTIONS.map((time) => {
                const inUse = inUseTimes.has(time);
                const selected = start === time;
                return (
                  <button
                    key={time}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    disabled={inUse}
                    onClick={() => {
                      setStart(time);
                      setDropdownOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 text-[12.5px] ${
                      inUse
                        ? "text-[#A1A1AA] cursor-not-allowed"
                        : selected
                          ? "bg-[#EFECE7] font-semibold text-[#16151A] cursor-pointer"
                          : "text-[#16151A] hover:bg-[#F7F7F8] cursor-pointer"
                    }`}
                  >
                    <span>{time}</span>
                    {inUse && <span className="text-[10.5px]">In use</span>}
                    {selected && !inUse && (
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>
            <p className="border-t border-[#EFEFF2] px-3 pt-2 pb-1 text-[10.5px] text-[#71717A]">
              Times already in your hours are greyed out.
            </p>
          </div>
        )}
      </div>

      <span className="text-[12px] text-[#71717A]" aria-hidden="true">
        –
      </span>

      <select
        aria-label="End time"
        value={end}
        onChange={(e) => setEnd(e.target.value)}
        className="h-[34px] rounded-[8px] border border-[#E4E4E7] bg-white px-2.5 text-[12.5px] font-medium text-[#16151A] cursor-pointer"
      >
        {EVENING_END_OPTIONS.map((time) => (
          <option key={time} value={time}>
            {time}
          </option>
        ))}
      </select>

      <button
        type="button"
        aria-label="Confirm added hours"
        onClick={() => onConfirm(start, end)}
        className="inline-flex h-[32px] w-[32px] items-center justify-center rounded-[8px] bg-[#16151A] text-white hover:bg-[#27262E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] cursor-pointer"
      >
        <Check className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
      <button
        type="button"
        aria-label="Cancel adding hours"
        onClick={onCancel}
        className="inline-flex h-[32px] w-[32px] items-center justify-center rounded-[8px] border border-[#E4E4E7] bg-white text-[#52525B] hover:text-[#16151A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] cursor-pointer"
      >
        <X className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
