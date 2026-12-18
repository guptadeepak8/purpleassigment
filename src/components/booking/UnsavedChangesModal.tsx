"use client";

import React, { useId } from "react";
import { DialogOverlay } from "@/components/ui/DialogOverlay";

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
  const titleId = useId();

  if (!mode) return null;

  const isSwitchTab = mode === "switch-tab";

  return (
    <DialogOverlay
      open={Boolean(mode)}
      ariaLabelledBy={titleId}
      onClose={onStay}
    >
      <div className="w-full max-w-[410px] rounded-[20px] bg-white p-6 shadow-[0_24px_64px_rgba(0,0,0,0.2)] my-auto">
        <h2
          id={titleId}
          className="text-[18px] font-bold tracking-[-0.015em] text-[#16151A]"
        >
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
            className="h-[42px] rounded-[10px] border border-[#E4E4E7] bg-white text-[13.5px] font-medium text-[#16151A] hover:bg-[#F8F8FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] cursor-pointer"
          >
            Discard
          </button>
          <button
            type="button"
            onClick={onSaveAndContinue}
            className="h-[42px] rounded-[10px] bg-[#16151A] text-[13.5px] font-medium text-white hover:bg-[#27262E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] cursor-pointer"
          >
            {isSwitchTab ? "Save availability" : "Save and leave"}
          </button>
        </div>

        <button
          type="button"
          onClick={onStay}
          className="mt-4 w-full text-center text-[13px] font-medium text-[#16151A] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] rounded cursor-pointer"
        >
          {isSwitchTab ? "Stay on Availability" : "Keep editing"}
        </button>
      </div>
    </DialogOverlay>
  );
}
