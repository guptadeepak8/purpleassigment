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
    <div className="space-y-5">
      <section
        aria-label="Customize website appearance"
        className="rounded-2xl border border-[#e2e0e6] bg-white p-7 shadow-[0px_4px_16px_0px_rgba(0,0,0,0.06)] flex flex-col gap-6"
      >
        <div className="space-y-2">
          <h2 className="text-xl leading-tight font-bold text-[#353241]">
            Make it yours
          </h2>
          <p className="text-[13px] text-[#5f5f69]">
            Pick a look for your site. You can change this anytime.
          </p>
        </div>

        {/* Color Swatches */}
        <div className="space-y-3">
          <p className="text-[13px] font-medium text-[#5f5f69]">Color</p>
          <div
            className="flex flex-wrap gap-4"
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
                  className="flex flex-col items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#592eff] rounded-lg cursor-pointer"
                >
                  <span
                    className={`w-12 h-12 rounded-full transition-transform ${
                      isSelected
                        ? "ring-2 ring-[#17171c] ring-offset-2"
                        : "hover:scale-105"
                    }`}
                    style={{ backgroundColor: colorOption.hex }}
                  />
                  <span
                    className={`text-[11px] ${
                      isSelected
                        ? "font-medium text-[#353241]"
                        : "text-[#6c6c77]"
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
        <div className="space-y-3">
          <p className="text-[13px] font-medium text-[#5f5f69]">Font</p>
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
                  className={`w-full flex items-center gap-3 rounded-[10px] bg-[#f1f0ec] px-3.5 py-2.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#592eff] cursor-pointer ${
                    fontOption.className
                  } ${
                    isSelected
                      ? "border-[1.5px] border-[#17171c] text-[#353241]"
                      : "border border-[#e2e0e6] text-[#353241] hover:bg-[#e7e5df]"
                  }`}
                >
                  <span className="text-lg font-normal w-6">Aa</span>
                  <span className="text-[13px] font-normal">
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
        className="rounded-2xl border border-[#e2e0e6] bg-white p-7 drop-shadow-[0px_4px_8px_rgba(0,0,0,0.06)]"
      >
        <ul className="space-y-6 text-base leading-[22px] text-[#5f5f69]">
          <li className="flex items-center gap-3">
            <ImageIcon
              className="w-4.75 h-4.75 text-[#5f5f69] shrink-0"
              aria-hidden="true"
            />
            <span>Post exclusive content for your subscribers</span>
          </li>
          <li className="flex items-center gap-3">
            <CreditCard
              className="w-4.75 h-4.75 text-[#5f5f69] shrink-0"
              aria-hidden="true"
            />
            <span>Sell memberships &amp; one-off unlocks</span>
          </li>
          <li className="flex items-center gap-3">
            <Link2
              className="w-4.75 h-4.75 text-[#5f5f69] shrink-0"
              aria-hidden="true"
            />
            <span>Replace every other bio link with this one</span>
          </li>
        </ul>
      </section>
    </div>
  );
}
