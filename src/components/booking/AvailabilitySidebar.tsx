import React from "react";
import { X } from "lucide-react";
import { BookingRules, UnavailableRange } from "@/types/booking";

interface AvailabilitySidebarProps {
  unavailable: UnavailableRange[];
  rules: BookingRules;
  onRemoveUnavailable: (id: string) => void;
  onOpenAddUnavailable: () => void;
  onChangeRules: (next: BookingRules) => void;
  onResetRules: () => void;
}

export function AvailabilitySidebar({
  unavailable,
  rules,
  onRemoveUnavailable,
  onOpenAddUnavailable,
  onChangeRules,
  onResetRules,
}: AvailabilitySidebarProps) {
  return (
    <div className="space-y-4">
      {/* Unavailable days */}
      <section className="rounded-[16px] border border-[#E6E6EB] bg-white p-5">
        <h2 className="text-[15.5px] font-bold text-[#16151A]">
          Unavailable days
        </h2>
        <p className="mt-1 text-[12px] text-[#6B7280] leading-relaxed">
          No one can book you on these days. If your AI agent is on, it still
          takes brand calls.
        </p>

        <div className="mt-4 space-y-2.5">
          {unavailable.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-[10px] bg-[#F4F3F0] px-3.5 py-2.5"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="text-center shrink-0">
                  <span className="block text-[9.5px] font-semibold uppercase text-[#71717A]">
                    {item.monthLabel}
                  </span>
                  <span className="block text-[12.5px] font-bold text-[#16151A]">
                    {item.dayRangeLabel}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold text-[#16151A] truncate">
                    {item.note}
                  </p>
                  <p className="text-[11.5px] text-[#71717A]">
                    Unavailable all day
                  </p>
                </div>
              </div>

              <button
                type="button"
                aria-label={`Remove ${item.note}`}
                onClick={() => onRemoveUnavailable(item.id)}
                className="p-1 text-[#71717A] hover:text-[#16151A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] rounded cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onOpenAddUnavailable}
          className="mt-3.5 w-full h-[38px] rounded-[10px] border border-[#E4E4E7] bg-white text-[13px] font-semibold text-[#16151A] hover:bg-[#F8F8FA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] cursor-pointer"
        >
          Add unavailable days
        </button>
      </section>

      {/* Booking rules */}
      <section className="rounded-[16px] border border-[#E6E6EB] bg-white p-5">
        <h2 className="text-[15.5px] font-bold text-[#16151A]">
          Booking rules
        </h2>
        <p className="mt-1 text-[12px] text-[#6B7280]">
          Recommended settings &mdash; most creators keep these.
        </p>

        <div className="mt-4 space-y-3 text-[13px]">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="rule-break" className="text-[#27272A]">
              Break between calls
            </label>
            <select
              id="rule-break"
              value={rules.breakBetweenCalls}
              onChange={(e) =>
                onChangeRules({
                  ...rules,
                  breakBetweenCalls: e.target.value,
                })
              }
              className="h-[34px] rounded-[8px] bg-[#F4F3F0] px-2.5 text-[12.5px] font-medium text-[#16151A] cursor-pointer"
            >
              <option value="10 min">10 min</option>
              <option value="15 min">15 min</option>
              <option value="30 min">30 min</option>
            </select>
          </div>

          <div className="flex items-center justify-between gap-2">
            <label htmlFor="rule-notice" className="text-[#27272A]">
              Notice before a booking
            </label>
            <select
              id="rule-notice"
              value={rules.noticeBeforeBooking}
              onChange={(e) =>
                onChangeRules({
                  ...rules,
                  noticeBeforeBooking: e.target.value,
                })
              }
              className="h-[34px] rounded-[8px] bg-[#F4F3F0] px-2.5 text-[12.5px] font-medium text-[#16151A] cursor-pointer"
            >
              <option value="6 hours">6 hours</option>
              <option value="12 hours">12 hours</option>
              <option value="24 hours">24 hours</option>
            </select>
          </div>

          <div className="flex items-center justify-between gap-2">
            <label htmlFor="rule-window" className="text-[#27272A]">
              Book up to
            </label>
            <select
              id="rule-window"
              value={rules.bookUpTo}
              onChange={(e) =>
                onChangeRules({
                  ...rules,
                  bookUpTo: e.target.value,
                })
              }
              className="h-[34px] rounded-[8px] bg-[#F4F3F0] px-2.5 text-[12.5px] font-medium text-[#16151A] cursor-pointer"
            >
              <option value="14 days ahead">14 days ahead</option>
              <option value="30 days ahead">30 days ahead</option>
              <option value="60 days ahead">60 days ahead</option>
            </select>
          </div>
        </div>

        <button
          type="button"
          onClick={onResetRules}
          className="mt-4 text-[12.5px] font-semibold text-[#16151A] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] rounded cursor-pointer"
        >
          Reset to recommended
        </button>
      </section>

      {/* Barter collaborations */}
      <section className="rounded-[16px] border border-[#E6E6EB] bg-white p-5">
        <h2 className="text-[15.5px] font-bold text-[#16151A]">
          Barter collaborations
        </h2>
        <p className="mt-1 text-[12px] text-[#6B7280] leading-relaxed">
          Whether brands can offer you a product-exchange deal instead of a paid
          one &mdash; based on your Instagram follower count.
        </p>
        <p className="mt-3 flex items-center gap-1.5 text-[12px] font-semibold text-[#16151A]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#16151A] shrink-0" />
          <span>Available to you &mdash; under 10,000 Instagram followers</span>
        </p>
        <p className="mt-2 text-[11.5px] text-[#71717A] leading-relaxed">
          AI never takes a barter call, even if your AI agent is on. You&apos;ll
          handle those yourself.
        </p>
      </section>
    </div>
  );
}
