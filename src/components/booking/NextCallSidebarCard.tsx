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
        <div className="rounded-[14px] bg-[#18171d] p-[20px] flex flex-col gap-[14px] text-white">
          <div className="flex items-center justify-between text-[12px]">
            <span className="rounded-full bg-[#2e2d34] px-[10px] py-[4px] font-medium text-[#c8c7d0]">
              {callWindowState === "live" ? "Live now" : "Next call"}
            </span>
            <span className="text-[#c8c7d0]">
              {callWindowState === "upcoming"
                ? "in 2h 15m"
                : callWindowState === "join-open"
                  ? "in 8 min"
                  : "Started 2 min ago"}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="w-[40px] h-[40px] rounded-full bg-[#2e2d34] text-[#c8c7d0] text-[14px] font-semibold flex items-center justify-center shrink-0"
            >
              {nextCall.initials}
            </span>
            <div className="min-w-0">
              <p className="text-[15px] font-semibold truncate">
                {nextCall.name}
              </p>
              <p className="text-[12.5px] text-[#c8c7d0] truncate">
                Today &middot; 4:00 PM &middot; {nextCall.callType} &middot;{" "}
                {nextCall.duration}
              </p>
            </div>
          </div>

          <div>
            {callWindowState === "upcoming" && (
              <button
                type="button"
                disabled
                className="w-full py-[11px] rounded-[10px] bg-[#2e2d34] text-[13px] font-semibold text-[#c8c7d0] cursor-not-allowed"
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
                className="w-full py-[11px] rounded-[10px] bg-white text-[13px] font-semibold text-[#18171d] hover:bg-[#f1f0ec] transition-colors cursor-pointer"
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
                className="w-full py-[11px] rounded-[10px] bg-[#d94848] text-[13px] font-semibold text-white hover:bg-[#c53b3b] transition-colors cursor-pointer"
              >
                Join now
              </button>
            )}
          </div>

          <p className="text-[12px] text-[#9695a0]">
            {callWindowState === "upcoming"
              ? "You can join 10 minutes before the call."
              : callWindowState === "join-open"
                ? `Check your camera and mic in the lobby before ${nextCall.name.split(" ")[0]} joins.`
                : `${nextCall.name.split(" ")[0]} is waiting for you.`}
          </p>
        </div>
      )}

      <div className="rounded-[12px] border border-[#e2e0e6] bg-white px-[16px] py-[12px] flex items-center justify-between gap-[12px]">
        <div className="flex items-start gap-[10px]">
          <Sparkles
            className="w-4 h-4 text-[#5f5f69] mt-0.5 shrink-0"
            aria-hidden="true"
          />
          <p className="text-[13px] font-medium text-[#18171d] leading-snug">
            Your AI agent spoke with 2 brands &mdash; Zomato and Lenskart
          </p>
        </div>
        <span className="inline-flex items-center gap-0.5 text-[12px] font-semibold text-[#18171d] shrink-0">
          View all <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        </span>
      </div>
    </aside>
  );
}
