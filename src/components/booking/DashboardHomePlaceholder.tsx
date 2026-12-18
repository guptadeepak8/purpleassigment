import React from "react";
import { NotificationMode } from "@/types/booking";

interface DashboardHomePlaceholderProps {
  firstName: string;
  onPreviewNotification: (mode: NotificationMode) => void;
}

export function DashboardHomePlaceholder({
  firstName,
  onPreviewNotification,
}: DashboardHomePlaceholderProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-[24px] sm:text-[26px] font-bold tracking-[-0.02em] text-[#16151A]">
            Good afternoon, {firstName}
          </h1>
          <p className="mt-1 text-[13.5px] text-[#6B7280]">
            Here&apos;s what&apos;s happening with your page today.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onPreviewNotification("starting-soon")}
            className="h-[34px] px-3 rounded-[9px] border border-[#E4E4E7] bg-white text-[12px] font-medium text-[#16151A] hover:bg-[#F8F8FA] cursor-pointer"
          >
            Preview 10m notification
          </button>
          <button
            type="button"
            onClick={() => onPreviewNotification("live-now")}
            className="h-[34px] px-3 rounded-[9px] border border-[#FECACA] bg-[#FEF2F2] text-[12px] font-medium text-[#DC2626] hover:bg-[#FEE2E2] cursor-pointer"
          >
            Preview Live notification
          </button>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
      >
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-[92px] rounded-[14px] border border-[#EAEAEF] bg-white p-4 space-y-2.5"
          >
            <div className="h-2.5 w-20 rounded-full bg-[#E5E5E0]" />
            <div className="h-5 w-14 rounded-md bg-[#E8E7EC]" />
          </div>
        ))}
      </div>

      <div aria-hidden="true" className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {[0, 1].map((panel) => (
          <div
            key={panel}
            className="h-[340px] rounded-[14px] border border-[#EAEAEF] bg-white p-5 space-y-3"
          >
            <div className="h-2.5 w-48 rounded-full bg-[#E5E5E0]" />
            <div className="h-2.5 w-36 rounded-full bg-[#ECEBF0]" />
            <div className="h-2.5 w-44 rounded-full bg-[#ECEBF0]" />
            <div className="h-2.5 w-32 rounded-full bg-[#ECEBF0]" />
            <div className="h-2.5 w-40 rounded-full bg-[#ECEBF0]" />
          </div>
        ))}
      </div>
    </div>
  );
}
