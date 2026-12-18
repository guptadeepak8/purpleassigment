"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  CircleDollarSign,
  Globe,
  Plus,
  Shield,
  X,
} from "lucide-react";
import {
  BookingRules,
  DayAvailability,
  formatSlotLabel,
  RECOMMENDED_BOOKING_RULES,
  TIME_OPTIONS,
  UnavailableRange,
  WeekdayKey,
} from "@/data/bookingData";
import { CopyHoursPopover } from "@/components/booking/CopyHoursPopover";
import { AddUnavailableDaysModal } from "@/components/booking/AddUnavailableDaysModal";
import { UnsavedChangesModal } from "@/components/booking/UnsavedChangesModal";

interface AvailabilityViewProps {
  username: string;
  savedWeekly: DayAvailability[];
  savedUnavailable: UnavailableRange[];
  savedRules: BookingRules;
  onSaveAll: (payload: {
    weekly: DayAvailability[];
    unavailable: UnavailableRange[];
    rules: BookingRules;
  }) => void;
  onBackToBookings: () => void;
}

export function AvailabilityView({
  username,
  savedWeekly,
  savedUnavailable,
  savedRules,
  onSaveAll,
  onBackToBookings,
}: AvailabilityViewProps) {
  const [activeTab, setActiveTab] = useState<"availability" | "pricing">(
    "availability"
  );
  const [weekly, setWeekly] = useState<DayAvailability[]>(savedWeekly);
  const [unavailable, setUnavailable] =
    useState<UnavailableRange[]>(savedUnavailable);
  const [rules, setRules] = useState<BookingRules>(savedRules);
  const [timezone, setTimezone] = useState("Asia/Kolkata (IST)");

  const [isDirty, setIsDirty] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Inline "+ Add hours" editor state (C25)
  const [addingForDay, setAddingForDay] = useState<WeekdayKey | null>(null);
  const [newStart, setNewStart] = useState("7:00 PM");
  const [newEnd, setNewEnd] = useState("9:00 PM");
  const [startDropdownOpen, setStartDropdownOpen] = useState(false);

  // Copy popover (C26 / C26b)
  const [copyPopoverDay, setCopyPopoverDay] = useState<WeekdayKey | null>(null);

  // Modals (C27, C41, C42)
  const [showUnavailableModal, setShowUnavailableModal] = useState(false);
  const [unsavedModalMode, setUnsavedModalMode] = useState<
    "leave" | "switch-tab" | null
  >(null);

  // Pricing tab demo state
  const [videoPrice, setVideoPrice] = useState("1500");
  const [voicePrice, setVoicePrice] = useState("800");

  const bookingSlug = username.trim() || "aisha";

  const commitSave = (afterSave?: () => void) => {
    setIsSaving(true);
    window.setTimeout(() => {
      onSaveAll({ weekly, unavailable, rules });
      setIsSaving(false);
      setIsDirty(false);
      afterSave?.();
    }, 550);
  };

  const handleToggleDay = (dayKey: WeekdayKey) => {
    setWeekly((prev) =>
      prev.map((d) => {
        if (d.day !== dayKey) return d;
        const nextEnabled = !d.enabled;
        return {
          ...d,
          enabled: nextEnabled,
          slots:
            nextEnabled && d.slots.length === 0
              ? [{ id: `${dayKey}-${Date.now()}`, start: "10:00 AM", end: "4:00 PM" }]
              : d.slots,
        };
      })
    );
    setIsDirty(true);
  };

  const handleRemoveSlot = (dayKey: WeekdayKey, slotId: string) => {
    setWeekly((prev) =>
      prev.map((d) => {
        if (d.day !== dayKey) return d;
        const remaining = d.slots.filter((s) => s.id !== slotId);
        return {
          ...d,
          slots: remaining,
          enabled: remaining.length > 0 ? d.enabled : false,
        };
      })
    );
    setIsDirty(true);
  };

  const handleOpenAddSlot = (dayKey: WeekdayKey) => {
    setAddingForDay(dayKey);
    setNewStart("7:00 PM");
    setNewEnd("9:00 PM");
    setStartDropdownOpen(true);
    setCopyPopoverDay(null);
  };

  const handleConfirmAddSlot = (dayKey: WeekdayKey) => {
    setWeekly((prev) =>
      prev.map((d) =>
        d.day === dayKey
          ? {
              ...d,
              enabled: true,
              slots: [
                ...d.slots,
                { id: `${dayKey}-${Date.now()}`, start: newStart, end: newEnd },
              ],
            }
          : d
      )
    );
    setAddingForDay(null);
    setStartDropdownOpen(false);
    setIsDirty(true);
  };

  const handleCopyApply = (source: DayAvailability, targets: WeekdayKey[]) => {
    const targetSet = new Set(targets);
    setWeekly((prev) =>
      prev.map((d) => {
        if (!targetSet.has(d.day)) return d;
        return {
          ...d,
          enabled: source.enabled,
          slots: source.slots.map((s, idx) => ({
            ...s,
            id: `${d.day}-${Date.now()}-${idx}`,
          })),
        };
      })
    );
    setCopyPopoverDay(null);
    setIsDirty(true);
  };

  const handleBackClick = () => {
    if (isDirty) {
      setUnsavedModalMode("leave");
      return;
    }
    onBackToBookings();
  };

  const handleTabClick = (tab: "availability" | "pricing") => {
    if (tab === activeTab) return;
    if (activeTab === "availability" && isDirty) {
      setUnsavedModalMode("switch-tab");
      return;
    }
    setActiveTab(tab);
  };

  const handleCopyBookingLink = () => {
    setCopiedLink(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(`https://creator.link/${bookingSlug}`).catch(() => {});
    }
    window.setTimeout(() => setCopiedLink(false), 1800);
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Breadcrumb */}
      <button
        type="button"
        onClick={handleBackClick}
        className="inline-flex items-center gap-1.5 text-[13px] text-[#71717A] hover:text-[#16151A] transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Bookings</span>
      </button>

      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-[24px] sm:text-[26px] font-bold tracking-[-0.02em] text-[#16151A]">
            Availability &amp; pricing
          </h1>
          <p className="mt-1 text-[13.5px] text-[#6B7280]">
            Set when people can book you, and what your calls cost.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <label className="relative inline-flex items-center">
            <Globe className="w-3.5 h-3.5 text-[#52525B] absolute left-3 pointer-events-none" />
            <select
              aria-label="Timezone"
              value={timezone}
              onChange={(e) => {
                setTimezone(e.target.value);
                setIsDirty(true);
              }}
              className="h-[40px] appearance-none rounded-[10px] border border-[#E4E4E7] bg-white pl-8 pr-8 text-[13px] font-medium text-[#16151A] focus:outline-none focus:border-[#16151A] cursor-pointer"
            >
              <option value="Asia/Kolkata (IST)">Asia/Kolkata (IST)</option>
              <option value="America/New_York (EST)">America/New_York (EST)</option>
              <option value="Europe/London (GMT)">Europe/London (GMT)</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#71717A] absolute right-2.5 pointer-events-none" />
          </label>

          <button
            type="button"
            disabled={!isDirty || isSaving}
            onClick={() => commitSave()}
            className={`h-[40px] px-4 rounded-[10px] text-[13px] font-medium transition-colors ${
              isSaving
                ? "bg-[#2C2B33] text-white cursor-wait"
                : isDirty
                  ? "bg-[#16151A] text-white hover:bg-[#27262E] cursor-pointer"
                  : "bg-[#EAEAEF] text-[#9A9AA3] cursor-not-allowed"
            }`}
          >
            {isSaving ? "Saving..." : "Save availability"}
          </button>
        </div>
      </div>

      {/* Tabs: Availability / Pricing */}
      <div
        role="tablist"
        aria-label="Availability and pricing tabs"
        className="inline-flex items-center rounded-[12px] border border-[#E6E6EB] bg-white p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "availability"}
          onClick={() => handleTabClick("availability")}
          className={`inline-flex items-center gap-1.5 rounded-[9px] px-3.5 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
            activeTab === "availability"
              ? "bg-[#16151A] text-white"
              : "text-[#52525B] hover:text-[#16151A]"
          }`}
        >
          <CalendarDays className="w-3.5 h-3.5" />
          <span>Availability</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "pricing"}
          onClick={() => handleTabClick("pricing")}
          className={`inline-flex items-center gap-1.5 rounded-[9px] px-3.5 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
            activeTab === "pricing"
              ? "bg-[#16151A] text-white"
              : "text-[#52525B] hover:text-[#16151A]"
          }`}
        >
          <CircleDollarSign className="w-3.5 h-3.5" />
          <span>Pricing</span>
        </button>
      </div>

      {activeTab === "pricing" ? (
        <section className="max-w-[640px] rounded-[16px] border border-[#E6E6EB] bg-white p-6 space-y-5">
          <div>
            <h2 className="text-[16px] font-bold text-[#16151A]">
              1:1 Call Pricing
            </h2>
            <p className="mt-1 text-[13px] text-[#6B7280]">
              Set your rates for fan video and voice calls.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-[12px] border border-[#E6E6EB] p-4">
              <label
                htmlFor="video-price"
                className="block text-[13px] font-semibold text-[#16151A]"
              >
                Video call (30 min)
              </label>
              <div className="mt-2 flex items-center rounded-[9px] border border-[#D4D4D8] px-3 h-[42px]">
                <span className="text-[13.5px] text-[#71717A] mr-1.5">₹</span>
                <input
                  id="video-price"
                  type="number"
                  value={videoPrice}
                  onChange={(e) => setVideoPrice(e.target.value)}
                  className="w-full text-[14px] font-medium text-[#16151A] focus:outline-none"
                />
              </div>
            </div>

            <div className="rounded-[12px] border border-[#E6E6EB] p-4">
              <label
                htmlFor="voice-price"
                className="block text-[13px] font-semibold text-[#16151A]"
              >
                Voice call (15 min)
              </label>
              <div className="mt-2 flex items-center rounded-[9px] border border-[#D4D4D8] px-3 h-[42px]">
                <span className="text-[13.5px] text-[#71717A] mr-1.5">₹</span>
                <input
                  id="voice-price"
                  type="number"
                  value={voicePrice}
                  onChange={(e) => setVoicePrice(e.target.value)}
                  className="w-full text-[14px] font-medium text-[#16151A] focus:outline-none"
                />
              </div>
            </div>
          </div>
        </section>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-[1.65fr_1fr] gap-5 items-start">
          {/* LEFT CARD: Weekly Hours */}
          <section className="rounded-[16px] border border-[#E6E6EB] bg-white p-5 sm:p-6">
            <h2 className="text-[16px] font-bold text-[#16151A]">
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

                // Times already used as start/end in this day's existing slots
                const inUseTimes = new Set(
                  dayItem.slots.flatMap((s) => [s.start, s.end])
                );

                return (
                  <div
                    key={dayItem.day}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start gap-3 flex-1 min-w-0">
                      {/* Day Checkbox */}
                      <label className="flex items-center gap-3 w-[124px] shrink-0 pt-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={dayItem.enabled}
                          onChange={() => handleToggleDay(dayItem.day)}
                          className="h-4 w-4 rounded border-[#D4D4D8] accent-[#16151A] cursor-pointer"
                        />
                        <span
                          className={`text-[13.5px] font-medium ${
                            dayItem.enabled
                              ? "text-[#16151A]"
                              : "text-[#9A9AA3]"
                          }`}
                        >
                          {dayItem.day}
                        </span>
                      </label>

                      {/* Time Slots + Inline Add Editor */}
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
                                  onClick={() =>
                                    handleRemoveSlot(dayItem.day, slot.id)
                                  }
                                  className="text-[#A1A1AA] hover:text-[#DC2626] opacity-70 group-hover:opacity-100 cursor-pointer"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              </span>
                            ))}

                            {!isAdding && (
                              <button
                                type="button"
                                aria-label={`Add hours for ${dayItem.day}`}
                                onClick={() => handleOpenAddSlot(dayItem.day)}
                                className="inline-flex h-[36px] w-[36px] items-center justify-center rounded-[9px] border border-[#E4E4E7] bg-white text-[#52525B] hover:bg-[#F4F4F5] hover:text-[#16151A] cursor-pointer"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        )}

                        {/* C25: Inline Add Hours Editor */}
                        {isAdding && (
                          <div className="relative inline-flex flex-wrap items-center gap-2 rounded-[11px] bg-[#F5F4F1] p-1.5">
                            <div className="relative">
                              <button
                                type="button"
                                onClick={() =>
                                  setStartDropdownOpen((prev) => !prev)
                                }
                                className="inline-flex items-center gap-1.5 h-[34px] rounded-[8px] border border-[#16151A] bg-white px-2.5 text-[12.5px] font-medium text-[#16151A] cursor-pointer"
                              >
                                <span>{newStart}</span>
                                <ChevronDown className="w-3.5 h-3.5 text-[#71717A]" />
                              </button>

                              {startDropdownOpen && (
                                <div className="absolute left-0 top-10 z-30 w-[196px] rounded-[12px] border border-[#E6E6EB] bg-white py-1.5 shadow-[0_14px_36px_rgba(0,0,0,0.14)]">
                                  <div className="max-h-[190px] overflow-y-auto">
                                    {TIME_OPTIONS.slice(18).map((time) => {
                                      const inUse = inUseTimes.has(time);
                                      const selected = newStart === time;
                                      return (
                                        <button
                                          key={time}
                                          type="button"
                                          disabled={inUse}
                                          onClick={() => {
                                            setNewStart(time);
                                            setStartDropdownOpen(false);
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
                                          {inUse && (
                                            <span className="text-[10.5px]">
                                              In use
                                            </span>
                                          )}
                                          {selected && !inUse && (
                                            <Check className="w-3.5 h-3.5" />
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

                            <span className="text-[12px] text-[#71717A]">–</span>

                            <select
                              aria-label="End time"
                              value={newEnd}
                              onChange={(e) => setNewEnd(e.target.value)}
                              className="h-[34px] rounded-[8px] border border-[#E4E4E7] bg-white px-2.5 text-[12.5px] font-medium text-[#16151A] cursor-pointer"
                            >
                              {TIME_OPTIONS.slice(19).map((time) => (
                                <option key={time} value={time}>
                                  {time}
                                </option>
                              ))}
                            </select>

                            <button
                              type="button"
                              aria-label="Confirm added hours"
                              onClick={() => handleConfirmAddSlot(dayItem.day)}
                              className="inline-flex h-[32px] w-[32px] items-center justify-center rounded-[8px] bg-[#16151A] text-white hover:bg-[#27262E] cursor-pointer"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              aria-label="Cancel adding hours"
                              onClick={() => {
                                setAddingForDay(null);
                                setStartDropdownOpen(false);
                              }}
                              className="inline-flex h-[32px] w-[32px] items-center justify-center rounded-[8px] border border-[#E4E4E7] bg-white text-[#52525B] hover:text-[#16151A] cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Copy Popover Trigger */}
                    <div className="relative self-end sm:self-start pt-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setCopyPopoverDay(isCopyOpen ? null : dayItem.day)
                        }
                        className={`text-[12.5px] font-medium transition-colors cursor-pointer ${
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
                          onApplyCopy={(targets) =>
                            handleCopyApply(dayItem, targets)
                          }
                        />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer Info Banner */}
            <div className="mt-4 flex items-start gap-2.5 rounded-[12px] bg-[#F5F4F1] px-4 py-3 text-[12px] text-[#52525B] leading-relaxed">
              <Shield className="w-4 h-4 text-[#71717A] mt-0.5 shrink-0" />
              <p>
                Changes to your hours only apply to new bookings &mdash; calls
                already booked won&apos;t change. Every request needs your
                approval, and unanswered requests expire after 48h or 2h before
                the call.
              </p>
            </div>
          </section>

          {/* RIGHT COLUMN: Unavailable days + Booking rules + Barter collaborations */}
          <div className="space-y-4">
            {/* Unavailable days */}
            <section className="rounded-[16px] border border-[#E6E6EB] bg-white p-5">
              <h2 className="text-[15.5px] font-bold text-[#16151A]">
                Unavailable days
              </h2>
              <p className="mt-1 text-[12px] text-[#6B7280] leading-relaxed">
                No one can book you on these days. If your AI agent is on, it
                still takes brand calls.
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
                      onClick={() => {
                        setUnavailable((prev) =>
                          prev.filter((u) => u.id !== item.id)
                        );
                        setIsDirty(true);
                      }}
                      className="p-1 text-[#71717A] hover:text-[#16151A] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setShowUnavailableModal(true)}
                className="mt-3.5 w-full h-[38px] rounded-[10px] border border-[#E4E4E7] bg-white text-[13px] font-semibold text-[#16151A] hover:bg-[#F8F8FA] transition-colors cursor-pointer"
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
                    onChange={(e) => {
                      setRules((prev) => ({
                        ...prev,
                        breakBetweenCalls: e.target.value,
                      }));
                      setIsDirty(true);
                    }}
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
                    onChange={(e) => {
                      setRules((prev) => ({
                        ...prev,
                        noticeBeforeBooking: e.target.value,
                      }));
                      setIsDirty(true);
                    }}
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
                    onChange={(e) => {
                      setRules((prev) => ({
                        ...prev,
                        bookUpTo: e.target.value,
                      }));
                      setIsDirty(true);
                    }}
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
                onClick={() => {
                  setRules(RECOMMENDED_BOOKING_RULES);
                  setIsDirty(true);
                }}
                className="mt-4 text-[12.5px] font-semibold text-[#16151A] hover:underline cursor-pointer"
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
                Whether brands can offer you a product-exchange deal instead of
                a paid one &mdash; based on your Instagram follower count.
              </p>
              <p className="mt-3 flex items-center gap-1.5 text-[12px] font-semibold text-[#16151A]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#16151A] shrink-0" />
                <span>
                  Available to you &mdash; under 10,000 Instagram followers
                </span>
              </p>
              <p className="mt-2 text-[11.5px] text-[#71717A] leading-relaxed">
                AI never takes a barter call, even if your AI agent is on.
                You&apos;ll handle those yourself.
              </p>
            </section>
          </div>
        </div>
      )}

      {/* Floating Bottom-Right Booking Page Pill Bar */}
      <div className="fixed bottom-4 right-4 z-30 flex items-center gap-3 rounded-full border border-[#E6E6EB] bg-white pl-4 pr-2 py-2 shadow-[0_12px_36px_rgba(0,0,0,0.12)]">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-[#52525B]" />
          <div className="leading-tight">
            <p className="text-[10px] text-[#71717A]">Your booking page</p>
            <p className="text-[12.5px] font-semibold text-[#16151A]">
              creator.link/{bookingSlug}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleCopyBookingLink}
          className="h-[32px] px-3 rounded-full border border-[#E4E4E7] bg-white text-[12px] font-medium text-[#16151A] hover:bg-[#F4F4F5] cursor-pointer"
        >
          {copiedLink ? "Copied" : "Copy"}
        </button>
        <button
          type="button"
          onClick={onBackToBookings}
          className="inline-flex items-center gap-1 h-[32px] px-3.5 rounded-full bg-[#16151A] text-[12px] font-medium text-white hover:bg-[#27262E] cursor-pointer"
        >
          <ArrowUpRight className="w-3.5 h-3.5" />
          <span>Open</span>
        </button>
      </div>

      {/* C27: Add Unavailable Days Modal */}
      <AddUnavailableDaysModal
        open={showUnavailableModal}
        existingRanges={unavailable}
        onCancel={() => setShowUnavailableModal(false)}
        onAddRange={(newRange) => {
          setUnavailable((prev) => [...prev, newRange]);
          setShowUnavailableModal(false);
          setIsDirty(true);
        }}
      />

      {/* C41 / C42: Unsaved Changes Modal */}
      <UnsavedChangesModal
        mode={unsavedModalMode}
        onDiscard={() => {
          const mode = unsavedModalMode;
          setWeekly(savedWeekly);
          setUnavailable(savedUnavailable);
          setRules(savedRules);
          setIsDirty(false);
          setUnsavedModalMode(null);
          if (mode === "leave") {
            onBackToBookings();
          } else if (mode === "switch-tab") {
            setActiveTab("pricing");
          }
        }}
        onSaveAndContinue={() => {
          const mode = unsavedModalMode;
          setUnsavedModalMode(null);
          commitSave(() => {
            if (mode === "leave") {
              onBackToBookings();
            } else if (mode === "switch-tab") {
              setActiveTab("pricing");
            }
          });
        }}
        onStay={() => setUnsavedModalMode(null)}
      />
    </div>
  );
}
