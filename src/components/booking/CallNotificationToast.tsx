"use client";

import React from "react";
import { Video, X } from "lucide-react";

export type NotificationMode = "starting-soon" | "live-now";

interface CallNotificationToastProps {
  mode: NotificationMode | null;
  callerName?: string;
  callSummary?: string;
  onDismiss: () => void;
  onPrimaryAction: () => void;
}

export function CallNotificationToast({
  mode,
  callerName = "Kabir Singh",
  callSummary = "Kabir Singh · Video · 30 min",
  onDismiss,
  onPrimaryAction,
}: CallNotificationToastProps) {
  if (!mode) return null;

  const firstName = callerName.split(" ")[0];
  const initial = firstName[0]?.toUpperCase() || "K";
  const isLive = mode === "live-now";

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-4 right-4 z-50 w-[calc(100vw-2rem)] max-w-[360px] rounded-[16px] border border-[#E6E6EB] bg-white p-4 shadow-[0_14px_40px_rgba(0,0,0,0.14)]"
    >
      <div className="flex items-start justify-between gap-2.5">
        <div className="flex items-start gap-3">
          <span className="w-9 h-9 rounded-full bg-[#F3F3F5] text-[#16151A] text-[13px] font-semibold flex items-center justify-center shrink-0 mt-0.5">
            {initial}
          </span>
          <div>
            {isLive ? (
              <p className="inline-flex items-center gap-1.5 text-[10.5px] font-bold tracking-[0.06em] uppercase text-[#DC3545]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#DC3545]" />
                LIVE NOW
              </p>
            ) : (
              <p className="text-[10.5px] font-semibold tracking-[0.06em] uppercase text-[#71717A]">
                STARTS IN 10 MIN
              </p>
            )}
            <p className="mt-0.5 text-[13.5px] font-semibold text-[#16151A] leading-snug">
              {isLive
                ? `${firstName} is waiting — your call has started`
                : `Your call with ${firstName} is coming up`}
            </p>
            <p className="mt-0.5 text-[12px] text-[#71717A]">{callSummary}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="p-1 text-[#71717A] hover:text-[#16151A] rounded cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="mt-3.5 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={onDismiss}
          className="h-[36px] rounded-[9px] border border-[#E4E4E7] bg-white text-[12.5px] font-medium text-[#16151A] hover:bg-[#F8F8FA] transition-colors cursor-pointer"
        >
          {isLive ? "Dismiss" : "Remind me in 5 min"}
        </button>
        <button
          type="button"
          onClick={onPrimaryAction}
          className={`h-[36px] rounded-[9px] inline-flex items-center justify-center gap-1.5 text-[12.5px] font-medium text-white transition-colors cursor-pointer ${
            isLive
              ? "bg-[#DC4C4C] hover:bg-[#C63B3B]"
              : "bg-[#16151A] hover:bg-[#27262E]"
          }`}
        >
          <Video className="w-3.5 h-3.5" />
          <span>{isLive ? "Join now" : "Open lobby"}</span>
        </button>
      </div>
    </div>
  );
}
