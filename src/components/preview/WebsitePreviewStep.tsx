"use client";

import React, { useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import { ACCENT_COLORS, FONT_OPTIONS } from "@/data/mockData";
import { AccentColorId, CreatorProfile, FontId } from "@/types/creator";
import { BrowserPreviewFrame } from "@/components/preview/BrowserPreviewFrame";
import { ThemeCustomizerPanel } from "@/components/preview/ThemeCustomizerPanel";

interface WebsitePreviewStepProps {
  profile: CreatorProfile;
  onStartOver: () => void;
  onContinueToBookings?: (initialView: "intro" | "calls") => void;
}

export function WebsitePreviewStep({
  profile,
  onStartOver,
  onContinueToBookings,
}: WebsitePreviewStepProps) {
  const [selectedColorId, setSelectedColorId] =
    useState<AccentColorId>("purple");
  const [selectedFontId, setSelectedFontId] = useState<FontId>("geist");
  const [completionStatus, setCompletionStatus] = useState<
    null | "completed" | "skipped"
  >(null);

  const accent =
    ACCENT_COLORS.find((c) => c.id === selectedColorId) ?? ACCENT_COLORS[0];
  const font =
    FONT_OPTIONS.find((f) => f.id === selectedFontId) ?? FONT_OPTIONS[0];

  const displayName =
    [profile.firstName.trim(), profile.lastName.trim()]
      .filter(Boolean)
      .join(" ") || "Maya Chen";
  const displayUsername = profile.username.trim() || "aanya";
  const avatarSrc = profile.avatarUrl || "/images/avatar.png";

  return (
    <main
      id="main-content"
      className="min-h-screen bg-[#FCFCFD] px-4 sm:px-8 py-8 sm:py-11"
    >
      <div className="max-w-[1180px] mx-auto">
        <header className="text-center mb-8 sm:mb-10">
          <h1 className="text-[26px] sm:text-[32px] font-bold tracking-[-0.02em] text-[#16151A]">
            Here&apos;s your website
          </h1>
          <p className="mt-2 text-[14px] text-[#6B7280]">
            Preview and customize the look &mdash; you can always change this
            later.
          </p>
        </header>

        {completionStatus && (
          <div
            role="status"
            aria-live="polite"
            className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-[14px] border border-[#E4E4E7] bg-white px-5 py-4 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white"
                style={{ backgroundColor: accent.hex }}
              >
                <Check className="w-4 h-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[14px] font-semibold text-[#16151A]">
                  {completionStatus === "completed"
                    ? `Your website creators.app/${displayUsername} is ready!`
                    : "Skipped to Dashboard (demo mode)"}
                </p>
                <p className="text-[12.5px] text-[#6B7280]">
                  Theme saved: {accent.label} accent &middot; {font.label} font.
                  All data is mocked locally.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onStartOver}
              className="inline-flex items-center justify-center gap-1.5 rounded-[8px] border border-[#E4E4E7] px-3.5 py-2 text-[12.5px] font-medium text-[#16151A] hover:bg-[#F4F4F5] transition-colors cursor-pointer shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Restart Demo Flow
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-[1.66fr_1fr] gap-6 items-start">
          <div className="space-y-6">
            <BrowserPreviewFrame
              displayName={displayName}
              displayUsername={displayUsername}
              avatarSrc={avatarSrc}
              accent={accent}
              font={font}
            />

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  if (onContinueToBookings) {
                    onContinueToBookings("intro");
                  } else {
                    setCompletionStatus("completed");
                  }
                }}
                className="h-[46px] px-6 rounded-[10px] text-[14px] font-medium text-white shadow-sm transition-opacity hover:opacity-92 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] focus-visible:ring-offset-2 cursor-pointer"
                style={{ backgroundColor: accent.hex }}
              >
                Complete Building the Website
              </button>
              <button
                type="button"
                onClick={() => {
                  if (onContinueToBookings) {
                    onContinueToBookings("calls");
                  } else {
                    setCompletionStatus("skipped");
                  }
                }}
                className="h-[46px] px-6 rounded-[10px] bg-white border border-[#E4E4E7] text-[14px] font-medium text-[#16151A] hover:bg-[#F8F8FA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] focus-visible:ring-offset-2 cursor-pointer"
              >
                Skip to Dashboard
              </button>
            </div>
          </div>

          <ThemeCustomizerPanel
            selectedColorId={selectedColorId}
            selectedFontId={selectedFontId}
            onSelectColor={setSelectedColorId}
            onSelectFont={setSelectedFontId}
          />
        </div>
      </div>
    </main>
  );
}
