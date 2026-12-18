"use client";

import React from "react";

interface UnsavedChangesModalProps {
  mode: "leave" | "switch-tab" | null;
  onDiscard: () => void;
  onSaveAndContinue: () => void;
  onStay: () => void;
}

export function UnsavedChangesModal({
  mode,
  onDiscard,
  onSaveAndContinue,
  onStay,
}: UnsavedChangesModalProps) {
  if (!mode) return null;

  const isSwitchTab = mode === "switch-tab";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Save changes to availability"
    >
      <div className="w-full max-w-[410px] rounded-[20px] bg-white p-6 shadow-[0_24px_64px_rgba(0,0,0,0.2)]">
        <h2 className="text-[18px] font-bold tracking-[-0.015em] text-[#16151A]">
          Save changes to availability?
        </h2>
        <p className="mt-2 text-[13.5px] leading-relaxed text-[#6B7280]">
          {isSwitchTab
            ? "You changed your weekly hours. Save them before you switch to Pricing, or they'll be lost."
            : "You changed your weekly hours. If you leave now, these changes won't be saved."}
        </p>

        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onDiscard}
            className="h-[42px] rounded-[10px] border border-[#E4E4E7] bg-white text-[13.5px] font-medium text-[#16151A] hover:bg-[#F8F8FA] cursor-pointer"
          >
            Discard
          </button>
          <button
            type="button"
            onClick={onSaveAndContinue}
            className="h-[42px] rounded-[10px] bg-[#16151A] text-[13.5px] font-medium text-white hover:bg-[#27262E] cursor-pointer"
          >
            {isSwitchTab ? "Save availability" : "Save and leave"}
          </button>
        </div>

        <button
          type="button"
          onClick={onStay}
          className="mt-4 w-full text-center text-[13px] font-medium text-[#16151A] hover:underline cursor-pointer"
        >
          {isSwitchTab ? "Stay on Availability" : "Keep editing"}
        </button>
      </div>
    </div>
  );
}
