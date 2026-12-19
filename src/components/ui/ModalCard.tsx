import React from "react";
import { ArrowLeft } from "lucide-react";

export interface ModalCardProps {
  children: React.ReactNode;
  onBack?: () => void;
  backLabel?: string;
  emailSummary?: {
    email: string;
    onEdit: () => void;
  };
  noPadding?: boolean;
  className?: string;
}

export function ModalCard({
  children,
  onBack,
  backLabel = "Go back",
  emailSummary,
  noPadding = false,
  className = "",
}: ModalCardProps) {
  return (
    <div
      className={`w-full max-w-[560px] rounded-[24px] bg-white border border-[#e2e0e6] shadow-[0px_4px_12px_0px_rgba(0,0,0,0.08)] ${
        noPadding ? "overflow-hidden" : "p-6 sm:p-[48px]"
      } ${className}`}
    >
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          aria-label={backLabel}
          className="mb-[24px] inline-flex items-center justify-center rounded-md p-1 -ml-1 text-[#353241] hover:text-[#18171d] hover:bg-[#f1f0ec] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#592eff] cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
      )}

      {emailSummary && (
        <div className="mb-[24px] h-[56px] flex items-center justify-between gap-3 rounded-[8px] bg-[#f1f0ec] px-[16px]">
          <span className="text-[16px] leading-[24px] text-[#353241] truncate">
            {emailSummary.email}
          </span>
          <button
            type="button"
            onClick={emailSummary.onEdit}
            className="shrink-0 text-[16px] leading-[24px] font-semibold text-[#18171d] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#592eff] rounded cursor-pointer"
          >
            Edit
          </button>
        </div>
      )}

      {children}
    </div>
  );
}
