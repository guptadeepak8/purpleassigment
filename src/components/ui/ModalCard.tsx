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
  className?: string;
}

export function ModalCard({
  children,
  onBack,
  backLabel = "Go back",
  emailSummary,
  className = "",
}: ModalCardProps) {
  return (
    <div
      className={`w-full max-w-[440px] rounded-[24px] bg-white border border-[#E8E8EC] shadow-[0_14px_44px_rgba(0,0,0,0.08)] px-6 py-7 sm:px-8 sm:py-8 ${className}`}
    >
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          aria-label={backLabel}
          className="mb-4 inline-flex items-center justify-center rounded-md p-1 -ml-1 text-[#52525B] hover:text-[#16151A] hover:bg-[#F4F4F5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
      )}

      {emailSummary && (
        <div className="mb-6 flex items-center justify-between gap-3 rounded-[10px] bg-[#EFECE7] px-4 py-3">
          <span className="text-[13.5px] text-[#16151A] truncate">
            {emailSummary.email}
          </span>
          <button
            type="button"
            onClick={emailSummary.onEdit}
            className="shrink-0 text-[13px] font-semibold text-[#16151A] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] rounded cursor-pointer"
          >
            Edit
          </button>
        </div>
      )}

      {children}
    </div>
  );
}
