"use client";

import React, { useState } from "react";
import { Send } from "lucide-react";
import { AccentColorOption, FontOption } from "@/types/creator";
import { PreviewCreatorSidebar } from "@/components/preview/PreviewCreatorSidebar";
import { PreviewFeedColumn } from "@/components/preview/PreviewFeedColumn";
import { PreviewEventsSidebar } from "@/components/preview/PreviewEventsSidebar";

interface BrowserPreviewFrameProps {
  displayName: string;
  displayUsername: string;
  avatarSrc: string;
  accent: AccentColorOption;
  font: FontOption;
}

export function BrowserPreviewFrame({
  displayName,
  displayUsername,
  avatarSrc,
  accent,
  font,
}: BrowserPreviewFrameProps) {
  const [previewTab, setPreviewTab] = useState<"home" | "exclusive">("home");

  return (
    <section
      aria-label="Live creator website preview"
      className={`rounded-[16px] border border-[#e2e0e6] bg-white shadow-[0px_4px_16px_0px_rgba(0,0,0,0.06)] overflow-hidden ${font.className}`}
    >
      {/* Browser Window Chrome */}
      <div className="flex items-center gap-[16px] bg-[#f1f0ec] h-[44px] px-[16px] border-b border-[#e2e0e6]">
        <div className="flex items-center gap-[8px]" aria-hidden="true">
          <span className="w-[8px] h-[8px] rounded-full bg-[#cecdca]" />
          <span className="w-[8px] h-[8px] rounded-full bg-[#cecdca]" />
          <span className="w-[8px] h-[8px] rounded-full bg-[#cecdca]" />
        </div>
        <div className="rounded-full bg-white px-[12px] py-[4px] text-[12px] leading-[15px] text-[#5f5f69] shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          creators.app/{displayUsername}
        </div>
      </div>

      {/* Mini Website Top Bar */}
      <div className="flex items-center justify-between px-4 sm:px-5 h-[44px] border-b border-[#F1F1F4]">
        <div
          className="flex items-center gap-4 text-[11px]"
          role="tablist"
          aria-label="Preview navigation"
        >
          <button
            type="button"
            role="tab"
            aria-selected={previewTab === "home"}
            onClick={() => setPreviewTab("home")}
            className={`h-[44px] border-b-2 transition-colors cursor-pointer ${
              previewTab === "home"
                ? "border-[#16151A] font-semibold text-[#16151A]"
                : "border-transparent text-[#71717A] hover:text-[#16151A]"
            }`}
          >
            Home
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={previewTab === "exclusive"}
            onClick={() => setPreviewTab("exclusive")}
            className={`h-[44px] border-b-2 transition-colors cursor-pointer ${
              previewTab === "exclusive"
                ? "border-[#16151A] font-semibold text-[#16151A]"
                : "border-transparent text-[#71717A] hover:text-[#16151A]"
            }`}
          >
            Exclusive
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[10.5px] font-medium text-[#16151A] px-1.5">
            Log In
          </span>
          <span
            className="inline-flex items-center justify-center rounded-[6px] px-3 py-1 text-[10.5px] font-medium text-white transition-colors"
            style={{ backgroundColor: accent.hex }}
          >
            Join
          </span>
          <span
            aria-hidden="true"
            className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#ECECEF] text-[#71717A]"
          >
            <Send className="w-3 h-3" />
          </span>
        </div>
      </div>

      {/* Mini Website Body (3 columns on md+) */}
      <div className="grid grid-cols-1 md:grid-cols-[182px_minmax(0,1fr)_154px] gap-4 p-4 sm:p-5">
        <PreviewCreatorSidebar
          displayName={displayName}
          avatarSrc={avatarSrc}
          accent={accent}
        />
        <PreviewFeedColumn previewTab={previewTab} />
        <PreviewEventsSidebar accent={accent} />
      </div>
    </section>
  );
}
