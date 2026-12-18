"use client";

import React, { useState } from "react";
import { BadgeCheck, ChevronDown } from "lucide-react";
import { SAMPLE_HIGHLIGHTS } from "@/data/mockData";
import { AccentColorOption } from "@/types/creator";

interface PreviewCreatorSidebarProps {
  displayName: string;
  avatarSrc: string;
  accent: AccentColorOption;
}

function SunsetCoverArt() {
  return (
    <div
      className="relative w-full h-[148px] rounded-[10px] overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #64748B 0%, #94A3B8 26%, #D6B4A1 54%, #F2C6B4 70%, #7C6A72 86%, #27222A 100%)",
      }}
      aria-hidden="true"
    >
      <div
        className="absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 w-28 h-16 rounded-full blur-xl opacity-80"
        style={{ background: "#FFE0C2" }}
      />
      <div className="absolute inset-x-0 bottom-[26%] h-[1px] bg-white/30" />
      <svg
        viewBox="0 0 180 150"
        className="absolute inset-0 w-full h-full"
        fill="none"
      >
        <path
          d="M118 42c3.5 0 6.5-3 6.5-6.5S121.5 29 118 29s-6.5 3-6.5 6.5S114.5 42 118 42z"
          fill="#1B191E"
        />
        <path
          d="M150 22l-26 24-22 14-14 26 28 6 12-18 14-30 14-16c2-2 1-5-1-6s-4-1-5 0z"
          fill="#1B191E"
        />
        <path
          d="M88 86l-28 42h14l22-30 18 14 22 16h12l-30-32-30-10z"
          fill="#1B191E"
        />
        <path
          d="M104 62l-34-8c-3-1-6 1-6 4s2 5 5 6l29 8 6-10z"
          fill="#1B191E"
        />
      </svg>
    </div>
  );
}

export function PreviewCreatorSidebar({
  displayName,
  avatarSrc,
  accent,
}: PreviewCreatorSidebarProps) {
  const [enquirySent, setEnquirySent] = useState(false);

  return (
    <aside className="space-y-3" aria-label="Creator profile preview">
      <div className="rounded-[12px] bg-[#FAF9F7] pb-3.5 overflow-hidden">
        <SunsetCoverArt />
        <div className="px-3 text-center">
          <div
            className="relative -mt-7 mx-auto w-[50px] h-[50px] rounded-full overflow-hidden border-[2.5px] bg-white shadow-sm"
            style={{ borderColor: accent.hex }}
          >
            <img
              src={avatarSrc}
              alt={displayName}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="mt-2 flex items-center justify-center gap-1">
            <h2 className="text-[12.5px] font-bold text-[#16151A] truncate">
              {displayName}
            </h2>
            <BadgeCheck
              className="w-3.5 h-3.5 text-[#52525B] shrink-0"
              aria-hidden="true"
            />
          </div>

          <p className="mt-1 text-[9.5px] leading-[1.45] text-[#6B7280]">
            Yoga teacher &amp; wellness coach &middot; slow living advocate.
            Sharing what&apos;s helping me build a life that feels good, one
            mindful step at a time{" "}
            <span className="font-medium" style={{ color: accent.hex }}>
              see more
            </span>
          </p>

          <div className="mt-3 grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => setEnquirySent((prev) => !prev)}
              aria-pressed={enquirySent}
              className="rounded-[6px] py-1.5 px-2 text-[9.5px] font-medium text-white transition-opacity hover:opacity-90 cursor-pointer"
              style={{ backgroundColor: accent.hex }}
            >
              {enquirySent ? "Enquiry Sent" : "Send Enquiry"}
            </button>
            <button
              type="button"
              className="inline-flex items-center justify-center gap-0.5 rounded-[6px] border border-[#E4E4E7] bg-white py-1.5 px-2 text-[9.5px] font-medium text-[#16151A] hover:bg-[#F4F4F5] cursor-pointer"
            >
              Connect
              <ChevronDown className="w-2.5 h-2.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Highlights Card */}
      <div className="rounded-[10px] border border-[#F0F0F2] bg-[#FAF9F7] p-2.5">
        <p className="text-[10px] font-semibold text-[#16151A] mb-2">
          Highlights
        </p>
        <div className="grid grid-cols-6 gap-1">
          {SAMPLE_HIGHLIGHTS.map((item) => (
            <div key={item} className="flex flex-col items-center gap-1">
              <span className="w-6 h-6 rounded-full bg-[#ECECE9] border border-[#E2E2DE]" />
              <span className="text-[7.5px] text-[#71717A] truncate max-w-full">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
