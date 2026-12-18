"use client";

import React from "react";
import { CreditCard, Image as ImageIcon, Link2 } from "lucide-react";
import { ACCENT_COLORS, FONT_OPTIONS } from "@/data/mockData";
import { AccentColorId, FontId } from "@/types/creator";

interface ThemeCustomizerPanelProps {
  selectedColorId: AccentColorId;
  selectedFontId: FontId;
  onSelectColor: (id: AccentColorId) => void;
  onSelectFont: (id: FontId) => void;
}

export function ThemeCustomizerPanel({
  selectedColorId,
  selectedFontId,
  onSelectColor,
  onSelectFont,
}: ThemeCustomizerPanelProps) {
  return (
    <div className="space-y-4">
      <section
        aria-label="Customize website appearance"
        className="rounded-[16px] border border-[#E5E5EA] bg-white p-6 shadow-[0_8px_28px_rgba(0,0,0,0.04)]"
      >
        <h2 className="text-[19px] font-bold tracking-[-0.015em] text-[#16151A]">
          Make it yours
        </h2>
        <p className="mt-1.5 text-[13px] text-[#6B7280]">
          Pick a look for your site. You can change this anytime.
        </p>

        {/* Color Swatches */}
        <div className="mt-5">
          <p className="text-[13px] text-[#52525B] mb-3">Color</p>
          <div
            className="grid grid-cols-4 gap-3"
            role="radiogroup"
            aria-label="Accent color"
          >
            {ACCENT_COLORS.map((colorOption) => {
              const isSelected = colorOption.id === selectedColorId;
              return (
                <button
                  key={colorOption.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onSelectColor(colorOption.id)}
                  className="flex flex-col items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] rounded-lg py-1 cursor-pointer"
                >
                  <span
                    className={`w-[38px] h-[38px] rounded-full transition-transform ${
                      isSelected
                        ? "ring-2 ring-[#16151A] ring-offset-2 scale-[1.03]"
                        : "hover:scale-105"
                    }`}
                    style={{ backgroundColor: colorOption.hex }}
                  />
                  <span
                    className={`text-[11.5px] ${
                      isSelected
                        ? "font-medium text-[#16151A]"
                        : "text-[#6B7280]"
                    }`}
                  >
                    {colorOption.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Font Selector */}
        <div className="mt-6">
          <p className="text-[13px] text-[#52525B] mb-3">Font</p>
          <div
            className="space-y-2.5"
            role="radiogroup"
            aria-label="Website font"
          >
            {FONT_OPTIONS.map((fontOption) => {
              const isSelected = fontOption.id === selectedFontId;
              return (
                <button
                  key={fontOption.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onSelectFont(fontOption.id)}
                  className={`w-full flex items-center gap-3.5 rounded-[10px] bg-[#EFECE7] px-4 py-3 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] cursor-pointer ${
                    fontOption.className
                  } ${
                    isSelected
                      ? "border-[1.5px] border-[#16151A] text-[#16151A]"
                      : "border-[1.5px] border-transparent text-[#27272A] hover:bg-[#E7E4DE]"
                  }`}
                >
                  <span className="text-[16px] font-medium w-6">Aa</span>
                  <span className="text-[13.5px] font-medium">
                    {fontOption.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Feature Highlights Card */}
      <section
        aria-label="Creator website benefits"
        className="rounded-[16px] border border-[#E5E5EA] bg-white p-6 shadow-[0_8px_28px_rgba(0,0,0,0.04)]"
      >
        <ul className="space-y-4 text-[13.5px] text-[#52525B]">
          <li className="flex items-center gap-3">
            <ImageIcon
              className="w-[17px] h-[17px] text-[#52525B] shrink-0"
              aria-hidden="true"
            />
            <span>Post exclusive content for your subscribers</span>
          </li>
          <li className="flex items-center gap-3">
            <CreditCard
              className="w-[17px] h-[17px] text-[#52525B] shrink-0"
              aria-hidden="true"
            />
            <span>Sell memberships &amp; one-off unlocks</span>
          </li>
          <li className="flex items-center gap-3">
            <Link2
              className="w-[17px] h-[17px] text-[#52525B] shrink-0"
              aria-hidden="true"
            />
            <span>Replace every other bio link with this one</span>
          </li>
        </ul>
      </section>
    </div>
  );
}
