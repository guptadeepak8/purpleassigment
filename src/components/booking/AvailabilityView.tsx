"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  ChevronDown,
  CircleDollarSign,
  Globe,
} from "lucide-react";
import { RECOMMENDED_BOOKING_RULES } from "@/data/bookingData";
import {
  BookingRules,
  DayAvailability,
  UnavailableRange,
  WeekdayKey,
} from "@/types/booking";
import { WeeklyHoursEditor } from "@/components/booking/WeeklyHoursEditor";
import { AvailabilitySidebar } from "@/components/booking/AvailabilitySidebar";
import { PricingTabPanel } from "@/components/booking/PricingTabPanel";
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

  const [showUnavailableModal, setShowUnavailableModal] = useState(false);
  const [unsavedModalMode, setUnsavedModalMode] = useState<
    "leave" | "switch-tab" | null
  >(null);

  const saveTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const bookingSlug = username.trim() || "aisha";

  const commitSave = (afterSave?: () => void) => {
    setIsSaving(true);
    if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
    saveTimerRef.current = window.setTimeout(() => {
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
              ? [
                  {
                    id: `${dayKey}-${Date.now()}`,
                    start: "10:00 AM",
                    end: "4:00 PM",
                  },
                ]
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

  const handleAddSlot = (dayKey: WeekdayKey, start: string, end: string) => {
    setWeekly((prev) =>
      prev.map((d) =>
        d.day === dayKey
          ? {
              ...d,
              enabled: true,
              slots: [...d.slots, { id: `${dayKey}-${Date.now()}`, start, end }],
            }
          : d
      )
    );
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
      navigator.clipboard
        .writeText(`https://creator.link/${bookingSlug}`)
        .catch(() => {});
    }
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopiedLink(false), 1800);
  };

  return (
    <div className="space-y-6 pb-20">
      <button
        type="button"
        onClick={handleBackClick}
        className="inline-flex items-center gap-1.5 text-[13px] text-[#71717A] hover:text-[#16151A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] rounded cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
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
            <Globe
              className="w-3.5 h-3.5 text-[#52525B] absolute left-3 pointer-events-none"
              aria-hidden="true"
            />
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
              <option value="America/New_York (EST)">
                America/New_York (EST)
              </option>
              <option value="Europe/London (GMT)">Europe/London (GMT)</option>
            </select>
            <ChevronDown
              className="w-3.5 h-3.5 text-[#71717A] absolute right-2.5 pointer-events-none"
              aria-hidden="true"
            />
          </label>

          <button
            type="button"
            disabled={!isDirty || isSaving}
            onClick={() => commitSave()}
            aria-busy={isSaving}
            className={`h-[40px] px-4 rounded-[10px] text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] ${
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

      {/* Tabs */}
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
          <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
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
          <CircleDollarSign className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Pricing</span>
        </button>
      </div>

      {activeTab === "pricing" ? (
        <PricingTabPanel />
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-[1.65fr_1fr] gap-5 items-start">
          <WeeklyHoursEditor
            weekly={weekly}
            onToggleDay={handleToggleDay}
            onRemoveSlot={handleRemoveSlot}
            onAddSlot={handleAddSlot}
            onCopyHours={handleCopyApply}
          />

          <AvailabilitySidebar
            unavailable={unavailable}
            rules={rules}
            onRemoveUnavailable={(id) => {
              setUnavailable((prev) => prev.filter((u) => u.id !== id));
              setIsDirty(true);
            }}
            onOpenAddUnavailable={() => setShowUnavailableModal(true)}
            onChangeRules={(nextRules) => {
              setRules(nextRules);
              setIsDirty(true);
            }}
            onResetRules={() => {
              setRules(RECOMMENDED_BOOKING_RULES);
              setIsDirty(true);
            }}
          />
        </div>
      )}

      {/* Floating Bottom-Right Booking Page Pill Bar */}
      <div className="fixed bottom-4 right-4 z-30 flex items-center gap-3 rounded-full border border-[#E6E6EB] bg-white pl-4 pr-2 py-2 shadow-[0_12px_36px_rgba(0,0,0,0.12)]">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-[#52525B]" aria-hidden="true" />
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
          className="h-[32px] px-3 rounded-full border border-[#E4E4E7] bg-white text-[12px] font-medium text-[#16151A] hover:bg-[#F4F4F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] cursor-pointer"
        >
          {copiedLink ? "Copied" : "Copy"}
        </button>
        <button
          type="button"
          onClick={handleBackClick}
          className="inline-flex items-center gap-1 h-[32px] px-3.5 rounded-full bg-[#16151A] text-[12px] font-medium text-white hover:bg-[#27262E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] cursor-pointer"
        >
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Open</span>
        </button>
      </div>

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
