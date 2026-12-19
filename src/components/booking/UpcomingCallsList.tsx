"use client";

import React, { useRef, useState } from "react";
import { Clock, MoreHorizontal, Phone, Video } from "lucide-react";
import { CallWindowState, UpcomingCall } from "@/types/booking";
import { useDismissibleLayer } from "@/hooks/useDismissibleLayer";

interface UpcomingCallsListProps {
  upcomingCalls: UpcomingCall[];
  callWindowState: CallWindowState;
  onCancelCall: (callId: string) => void;
  onCancelAllCalls: () => void;
  onStatusMessage: (message: string) => void;
}

export function UpcomingCallsList({
  upcomingCalls,
  callWindowState,
  onCancelCall,
  onCancelAllCalls,
  onStatusMessage,
}: UpcomingCallsListProps) {
  const [openMenuCallId, setOpenMenuCallId] = useState<string | null>(null);
  const [showCancelAllBar, setShowCancelAllBar] = useState(false);
  const activeMenuRef = useRef<HTMLDivElement | null>(null);

  useDismissibleLayer({
    open: openMenuCallId !== null,
    containerRef: activeMenuRef,
    onDismiss: () => setOpenMenuCallId(null),
  });

  return (
    <section aria-labelledby="upcoming-calls-heading">
      <div className="flex items-center gap-2 mb-3">
        <h2
          id="upcoming-calls-heading"
          className="text-[11px] font-semibold tracking-[0.06em] uppercase text-[#71717A]"
        >
          UPCOMING
        </h2>
        <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#F1F1F4] px-1.5 text-[11px] font-semibold text-[#16151A]">
          {upcomingCalls.length}
        </span>
      </div>

      {upcomingCalls.length === 0 ? (
        <div className="rounded-[16px] border border-dashed border-[#E4E4E7] bg-[#FAFAFB] px-6 py-8 text-center">
          <p className="text-[14px] font-medium text-[#16151A]">
            No upcoming calls
          </p>
          <p className="mt-1 text-[12.5px] text-[#71717A]">
            Accepted calls will show up here.
          </p>
        </div>
      ) : (
        <div className="rounded-[14px] border border-[#e2e0e6] bg-white divide-y divide-[#f0eeeb]">
          {upcomingCalls.map((call, idx) => {
            const isFirst = idx === 0 && call.isToday;
            const menuOpen = openMenuCallId === call.id;

            return (
              <div
                key={call.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-[16px] px-[20px] py-[16px]"
              >
                <div className="flex items-center gap-[16px] min-w-0">
                  <div
                    className={`w-[54px] py-[8px] rounded-[10px] flex flex-col items-center justify-center shrink-0 ${
                      call.isToday
                        ? "bg-[#18171d] text-white"
                        : "bg-[#f5f6f9] text-[#18171d]"
                    }`}
                  >
                    <span
                      className={`text-[10px] font-semibold uppercase tracking-[0.04em] ${
                        call.isToday ? "text-[#c8c7d0]" : "text-[#8a8a96]"
                      }`}
                    >
                      {call.dayTop}
                    </span>
                    <span className="text-[18px] font-semibold leading-tight">
                      {call.dayNum}
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className="w-8 h-8 rounded-full bg-[#f5f6f9] text-[#18171d] text-[12px] font-semibold flex items-center justify-center shrink-0"
                  >
                    {call.initials}
                  </span>

                  <div className="min-w-0">
                    <p className="text-[15px] font-semibold text-[#18171d] truncate">
                      {call.name}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-[12.5px] text-[#6c6c77] truncate">
                      {call.callType === "Video" ? (
                        <Video className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      ) : (
                        <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      )}
                      <span>
                        {call.timeRange} &middot; {call.callType} &middot;{" "}
                        {call.duration} &middot; {call.price}
                      </span>
                    </p>
                  </div>
                </div>

                <div
                  ref={menuOpen ? activeMenuRef : undefined}
                  className="relative flex items-center justify-end gap-2.5 shrink-0"
                >
                  {isFirst ? (
                    callWindowState === "upcoming" ? (
                      <span className="inline-flex items-center gap-1 text-[12px] text-[#52525B]">
                        <Clock
                          className="w-3.5 h-3.5 text-[#71717A]"
                          aria-hidden="true"
                        />
                        {call.startsInLabel ?? "Starts in 2h 15m"}
                      </span>
                    ) : callWindowState === "join-open" ? (
                      <>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-1 text-[11.5px] font-medium text-[#15803D]">
                          <Clock className="w-3 h-3" aria-hidden="true" />
                          Starts in 8 min
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onStatusMessage(
                              `Opened call lobby with ${call.name} (demo mode).`
                            )
                          }
                          className="inline-flex items-center gap-1.5 h-[34px] px-3.5 rounded-[9px] bg-[#16151A] text-[12.5px] font-medium text-white hover:bg-[#27262E] cursor-pointer"
                        >
                          <Video className="w-3.5 h-3.5" aria-hidden="true" />
                          Join
                        </button>
                      </>
                    ) : (
                      <>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF2F2] px-2.5 py-1 text-[11.5px] font-semibold text-[#DC3545]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#DC3545]" />
                          Live
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onStatusMessage(
                              `Joined live call with ${call.name} (demo mode).`
                            )
                          }
                          className="inline-flex items-center gap-1.5 h-[34px] px-3.5 rounded-[9px] bg-[#DC4C4C] text-[12.5px] font-medium text-white hover:bg-[#C63B3B] cursor-pointer"
                        >
                          <Video className="w-3.5 h-3.5" aria-hidden="true" />
                          Join now
                        </button>
                      </>
                    )
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        onStatusMessage(
                          `Viewing details for ${call.name} (${call.timeRange}).`
                        )
                      }
                      className="px-[14px] py-[8px] rounded-[10px] border border-[#e2e0e6] bg-white text-[13px] font-semibold text-[#18171d] hover:bg-[#f5f6f9] cursor-pointer"
                    >
                      Details
                    </button>
                  )}

                  <button
                    type="button"
                    aria-label={`More options for ${call.name}`}
                    aria-haspopup="menu"
                    aria-expanded={menuOpen}
                    onClick={() => {
                      setOpenMenuCallId(menuOpen ? null : call.id);
                      setShowCancelAllBar(true);
                    }}
                    className="p-1.5 text-[#71717A] hover:text-[#16151A] hover:bg-[#F4F4F5] rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] cursor-pointer"
                  >
                    <MoreHorizontal className="w-4 h-4" aria-hidden="true" />
                  </button>

                  {menuOpen && (
                    <div
                      role="menu"
                      className="absolute right-0 top-10 z-20 w-44 rounded-[12px] border border-[#E6E6EB] bg-white py-1.5 shadow-lg"
                    >
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setOpenMenuCallId(null);
                          onCancelCall(call.id);
                        }}
                        className="w-full px-3.5 py-2 text-left text-[12.5px] font-medium text-[#DC2626] hover:bg-[#FEF2F2] cursor-pointer"
                      >
                        Cancel this call
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {showCancelAllBar && upcomingCalls.length > 0 && (
        <div className="mt-5 flex justify-center">
          <button
            type="button"
            onClick={() => {
              onCancelAllCalls();
              setShowCancelAllBar(false);
            }}
            className="h-[40px] px-5 rounded-[10px] bg-[#DC4C4C] text-[13px] font-medium text-white shadow-sm hover:bg-[#C63B3B] transition-colors cursor-pointer"
          >
            Cancel all upcoming calls
          </button>
        </div>
      )}
    </section>
  );
}
