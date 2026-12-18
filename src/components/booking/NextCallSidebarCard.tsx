import React from "react";
import { ChevronRight, Sparkles } from "lucide-react";
import { CallWindowState, UpcomingCall } from "@/types/booking";

interface NextCallSidebarCardProps {
  nextCall: UpcomingCall | null;
  callWindowState: CallWindowState;
  onJoinAction: (message: string) => void;
}

export function NextCallSidebarCard({
  nextCall,
  callWindowState,
  onJoinAction,
}: NextCallSidebarCardProps) {
  return (
    <aside className="space-y-4" aria-label="Next call and AI agent summary">
      {nextCall && (
        <div className="rounded-[16px] bg-[#16151A] p-4.5 text-white">
          <div className="flex items-center justify-between text-[11.5px]">
            <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-medium text-white/90">
              {callWindowState === "live" ? "Live now" : "Next call"}
            </span>
            <span className="text-white/70">
              {callWindowState === "upcoming"
                ? "in 2h 15m"
                : callWindowState === "join-open"
                  ? "in 8 min"
                  : "Started 2 min ago"}
            </span>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="w-9 h-9 rounded-full bg-white/12 text-white text-[13px] font-semibold flex items-center justify-center shrink-0"
            >
              {nextCall.initials}
            </span>
            <div className="min-w-0">
              <p className="text-[14px] font-semibold truncate">
                {nextCall.name}
              </p>
              <p className="text-[12px] text-white/65 truncate">
                Today &middot; 4:00 PM &middot; {nextCall.callType} &middot;{" "}
                {nextCall.duration}
              </p>
            </div>
          </div>

          <div className="mt-4">
            {callWindowState === "upcoming" && (
              <button
                type="button"
                disabled
                className="w-full h-[40px] rounded-[10px] bg-white/12 text-[13px] font-medium text-white/80 cursor-not-allowed"
              >
                Opens at 3:50 PM
              </button>
            )}

            {callWindowState === "join-open" && (
              <button
                type="button"
                onClick={() =>
                  onJoinAction(
                    `Opened call lobby with ${nextCall.name} (demo mode).`
                  )
                }
                className="w-full h-[40px] rounded-[10px] bg-white text-[13px] font-semibold text-[#16151A] hover:bg-[#F3F3F5] transition-colors cursor-pointer"
              >
                Join call
              </button>
            )}

            {callWindowState === "live" && (
              <button
                type="button"
                onClick={() =>
                  onJoinAction(
                    `Joined live call with ${nextCall.name} (demo mode).`
                  )
                }
                className="w-full h-[40px] rounded-[10px] bg-[#DC4C4C] text-[13px] font-semibold text-white hover:bg-[#C63B3B] transition-colors cursor-pointer"
              >
                Join now
              </button>
            )}
          </div>

          <p className="mt-3 text-[11.5px] text-white/55">
            {callWindowState === "upcoming"
              ? "You can join 10 minutes before the call."
              : callWindowState === "join-open"
                ? `Check your camera and mic in the lobby before ${nextCall.name.split(" ")[0]} joins.`
                : `${nextCall.name.split(" ")[0]} is waiting for you.`}
          </p>
        </div>
      )}

      <div className="rounded-[14px] border border-[#E6E6EB] bg-white px-4 py-3.5 flex items-center justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <Sparkles
            className="w-4 h-4 text-[#52525B] mt-0.5 shrink-0"
            aria-hidden="true"
          />
          <p className="text-[12.5px] font-medium text-[#16151A] leading-snug">
            Your AI agent spoke with 2 brands &mdash; Zomato and Lenskart
          </p>
        </div>
        <span className="inline-flex items-center gap-0.5 text-[12px] font-semibold text-[#16151A] shrink-0">
          View all <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        </span>
      </div>
    </aside>
  );
}
