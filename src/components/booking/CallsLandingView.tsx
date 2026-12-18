"use client";

import React, { useState } from "react";
import {
  CalendarDays,
  Check,
  ChevronRight,
  Clock,
  MoreHorizontal,
  Phone,
  Radio,
  Sparkles,
  TrendingUp,
  Video,
} from "lucide-react";
import {
  BOOKING_STATS,
  CallRequest,
  CallWindowState,
  UpcomingCall,
} from "@/data/bookingData";
import { RequestDetailsPanel } from "@/components/booking/RequestDetailsPanel";
import { DeclineRequestModal } from "@/components/booking/DeclineRequestModal";
import { NotificationMode } from "@/components/booking/CallNotificationToast";

interface CallsLandingViewProps {
  requests: CallRequest[];
  upcomingCalls: UpcomingCall[];
  callWindowState: CallWindowState;
  onCallWindowStateChange: (next: CallWindowState) => void;
  onAcceptRequest: (request: CallRequest) => void;
  onDeclineRequest: (request: CallRequest) => void;
  onUndoDecline: () => void;
  declinedNotice: { name: string; price: string } | null;
  onCancelCall: (callId: string) => void;
  onCancelAllCalls: () => void;
  onOpenAvailability: () => void;
  onTriggerNotification: (mode: NotificationMode) => void;
}

export function CallsLandingView({
  requests,
  upcomingCalls,
  callWindowState,
  onCallWindowStateChange,
  onAcceptRequest,
  onDeclineRequest,
  onUndoDecline,
  declinedNotice,
  onCancelCall,
  onCancelAllCalls,
  onOpenAvailability,
  onTriggerNotification,
}: CallsLandingViewProps) {
  const [selectedRequest, setSelectedRequest] = useState<CallRequest | null>(
    null
  );
  const [decliningRequest, setDecliningRequest] = useState<CallRequest | null>(
    null
  );
  const [openMenuCallId, setOpenMenuCallId] = useState<string | null>(null);
  const [showCancelAllBar, setShowCancelAllBar] = useState(false);
  const [joinedCallMessage, setJoinedCallMessage] = useState<string | null>(
    null
  );

  const nextCall = upcomingCalls[0] ?? null;

  return (
    <div className="space-y-6 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-[24px] sm:text-[26px] font-bold tracking-[-0.02em] text-[#16151A]">
            Bookings
          </h1>
          <p className="mt-1 text-[13.5px] text-[#6B7280]">
            Manage 1:1 call requests from fans and brands, and your upcoming
            calls.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenAvailability}
          className="inline-flex items-center justify-center gap-2 self-start sm:self-auto h-[40px] px-4 rounded-[10px] border border-[#E4E4E7] bg-white text-[13px] font-semibold text-[#16151A] hover:bg-[#F8F8FA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] cursor-pointer"
        >
          <CalendarDays className="w-4 h-4 text-[#52525B]" />
          <span>Manage availability &amp; Pricing</span>
        </button>
      </div>

      {/* KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
        {BOOKING_STATS.map((stat) => (
          <div
            key={stat.id}
            className="rounded-[14px] border border-[#EAEAEF] bg-white p-3.5"
          >
            <div className="rounded-[10px] bg-[#F6F6F8] px-3 py-2.5">
              <div className="flex items-center gap-1.5 text-[12px] text-[#6B7280]">
                <Radio className="w-3.5 h-3.5 text-[#7C3AED]" />
                <span>{stat.label}</span>
              </div>
              <p className="mt-1 text-[19px] font-bold text-[#16151A]">
                {stat.value}
              </p>
            </div>
            <p className="mt-2.5 px-1 flex items-center gap-1 text-[12px] text-[#6B7280]">
              <TrendingUp className="w-3.5 h-3.5 text-[#16A34A]" />
              <span className="font-semibold text-[#16A34A]">{stat.delta}</span>
              <span>from last week</span>
            </p>
          </div>
        ))}
      </div>

      {/* Subtle Demo Call State Switcher (for testing C1 / C48 / C50 / C51 / C51b) */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[10px] bg-[#F7F7F8] border border-[#ECECF0] px-3.5 py-2 text-[12px]">
        <span className="text-[#71717A] font-medium">Call window preview:</span>
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: "upcoming", label: "2h 15m before" },
              { id: "join-open", label: "8 min (Join open)" },
              { id: "live", label: "Live now" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onCallWindowStateChange(item.id)}
              className={`rounded-full px-2.5 py-1 text-[11.5px] font-medium transition-colors cursor-pointer ${
                callWindowState === item.id
                  ? "bg-[#16151A] text-white"
                  : "bg-white border border-[#E4E4E7] text-[#52525B] hover:bg-[#EFEFF2]"
              }`}
            >
              {item.label}
            </button>
          ))}
          <span className="mx-1 text-[#D4D4D8]" aria-hidden="true">
            |
          </span>
          <button
            type="button"
            onClick={() => onTriggerNotification("starting-soon")}
            className="rounded-full bg-white border border-[#E4E4E7] px-2.5 py-1 text-[11.5px] font-medium text-[#52525B] hover:bg-[#EFEFF2] cursor-pointer"
          >
            10m toast
          </button>
          <button
            type="button"
            onClick={() => onTriggerNotification("live-now")}
            className="rounded-full bg-white border border-[#E4E4E7] px-2.5 py-1 text-[11.5px] font-medium text-[#DC3545] hover:bg-[#FEF2F2] cursor-pointer"
          >
            Live toast
          </button>
        </div>
      </div>

      {joinedCallMessage && (
        <div
          role="status"
          className="flex items-center justify-between rounded-[12px] border border-[#BBF7D0] bg-[#F0FDF4] px-4 py-3 text-[13px] text-[#166534]"
        >
          <span>{joinedCallMessage}</span>
          <button
            type="button"
            onClick={() => setJoinedCallMessage(null)}
            className="text-[12px] font-semibold underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Main 2-Column Workspace */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_296px] gap-6 items-start">
        {/* LEFT COLUMN */}
        <div className="space-y-6 min-w-0">
          {/* Needs Your Response */}
          <section aria-labelledby="needs-response-heading">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <h2
                  id="needs-response-heading"
                  className="text-[11px] font-semibold tracking-[0.06em] uppercase text-[#71717A]"
                >
                  NEEDS YOUR RESPONSE
                </h2>
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#F1F1F4] px-1.5 text-[11px] font-semibold text-[#16151A]">
                  {requests.length}
                </span>
              </div>
              <div className="flex items-center gap-3 text-[11.5px] text-[#71717A]">
                <span className="hidden sm:inline">
                  Unanswered requests expire after 48h, or 2h before the call
                </span>
                <span className="inline-flex items-center gap-0.5 font-medium text-[#16151A]">
                  Past calls <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            {requests.length === 0 ? (
              <div className="rounded-[16px] border border-dashed border-[#E4E4E7] bg-[#FAFAFB] px-6 py-8 text-center">
                <p className="text-[14px] font-medium text-[#16151A]">
                  All caught up
                </p>
                <p className="mt-1 text-[12.5px] text-[#71717A]">
                  No pending call requests need your response right now.
                </p>
              </div>
            ) : (
              <div className="space-y-3.5">
                {requests.map((req) => (
                  <article
                    key={req.id}
                    className="rounded-[16px] border border-[#E6E6EB] bg-white p-5 transition-colors hover:border-[#D4D4DC]"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span className="w-9 h-9 rounded-full bg-[#F2F2F4] text-[#16151A] text-[13px] font-semibold flex items-center justify-center shrink-0">
                          {req.initials}
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-[14.5px] font-semibold text-[#16151A]">
                              {req.name}
                            </h3>
                            <span className="inline-flex items-center gap-1 text-[12px] text-[#71717A]">
                              {req.callType === "Video" ? (
                                <Video className="w-3.5 h-3.5" />
                              ) : (
                                <Phone className="w-3.5 h-3.5" />
                              )}
                              {req.callType} &middot; {req.duration}
                            </span>
                          </div>
                          <p className="mt-0.5 text-[12.5px] text-[#71717A]">
                            {req.handle} &middot; {req.meta}
                          </p>
                        </div>
                      </div>

                      <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1.5">
                        <span className="text-[15px] font-bold text-[#16151A]">
                          {req.price}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF4E6] px-2.5 py-0.5 text-[11px] font-medium text-[#B45309]">
                          <Clock className="w-3 h-3" />
                          {req.respondIn}
                        </span>
                      </div>
                    </div>

                    <div className="mt-3.5 space-y-2">
                      <p className="flex items-center gap-2 text-[13px] font-medium text-[#16151A]">
                        <CalendarDays className="w-3.5 h-3.5 text-[#71717A]" />
                        <span>{req.dateLabel}</span>
                      </p>

                      {req.slotConflictNote && (
                        <p className="inline-flex items-center gap-1.5 rounded-[8px] bg-[#F5F5F7] px-2.5 py-1 text-[11.5px] text-[#52525B]">
                          <Clock className="w-3 h-3 text-[#71717A]" />
                          <span>{req.slotConflictNote}</span>
                        </p>
                      )}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => setSelectedRequest(req)}
                        className="inline-flex items-center gap-1 text-[13px] font-medium text-[#16151A] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] rounded cursor-pointer"
                      >
                        <span>View details</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setDecliningRequest(req)}
                          className="h-[36px] px-4 rounded-[9px] border border-[#E4E4E7] bg-white text-[13px] font-medium text-[#16151A] hover:bg-[#F8F8FA] transition-colors cursor-pointer"
                        >
                          Decline
                        </button>
                        <button
                          type="button"
                          onClick={() => onAcceptRequest(req)}
                          className="h-[36px] px-4 rounded-[9px] bg-[#16151A] text-[13px] font-medium text-white hover:bg-[#27262E] transition-colors cursor-pointer"
                        >
                          Accept
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* Upcoming Calls */}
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
              <div className="rounded-[16px] border border-[#E6E6EB] bg-white divide-y divide-[#EFEFF2]">
                {upcomingCalls.map((call, idx) => {
                  const isFirst = idx === 0 && call.isToday;
                  const menuOpen = openMenuCallId === call.id;

                  return (
                    <div
                      key={call.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3.5"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className={`w-[46px] h-[48px] rounded-[10px] flex flex-col items-center justify-center shrink-0 ${
                            call.isToday
                              ? "bg-[#16151A] text-white"
                              : "bg-[#F4F4F6] text-[#16151A]"
                          }`}
                        >
                          <span
                            className={`text-[9px] font-semibold uppercase tracking-[0.04em] ${
                              call.isToday ? "text-white/75" : "text-[#71717A]"
                            }`}
                          >
                            {call.dayTop}
                          </span>
                          <span className="text-[16px] font-bold leading-tight">
                            {call.dayNum}
                          </span>
                        </div>

                        <span className="w-8 h-8 rounded-full bg-[#F2F2F4] text-[#16151A] text-[12px] font-semibold flex items-center justify-center shrink-0">
                          {call.initials}
                        </span>

                        <div className="min-w-0">
                          <p className="text-[14px] font-semibold text-[#16151A] truncate">
                            {call.name}
                          </p>
                          <p className="mt-0.5 flex items-center gap-1.5 text-[12px] text-[#71717A] truncate">
                            {call.callType === "Video" ? (
                              <Video className="w-3.5 h-3.5 shrink-0" />
                            ) : (
                              <Phone className="w-3.5 h-3.5 shrink-0" />
                            )}
                            <span>
                              {call.timeRange} &middot; {call.callType} &middot;{" "}
                              {call.duration} &middot; {call.price}
                            </span>
                          </p>
                        </div>
                      </div>

                      <div className="relative flex items-center justify-end gap-2.5 shrink-0">
                        {isFirst ? (
                          callWindowState === "upcoming" ? (
                            <span className="inline-flex items-center gap-1 text-[12px] text-[#52525B]">
                              <Clock className="w-3.5 h-3.5 text-[#71717A]" />
                              {call.startsInLabel ?? "Starts in 2h 15m"}
                            </span>
                          ) : callWindowState === "join-open" ? (
                            <>
                              <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-1 text-[11.5px] font-medium text-[#15803D]">
                                <Clock className="w-3 h-3" />
                                Starts in 8 min
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  setJoinedCallMessage(
                                    `Opened call lobby with ${call.name} (demo mode).`
                                  )
                                }
                                className="inline-flex items-center gap-1.5 h-[34px] px-3.5 rounded-[9px] bg-[#16151A] text-[12.5px] font-medium text-white hover:bg-[#27262E] cursor-pointer"
                              >
                                <Video className="w-3.5 h-3.5" />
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
                                  setJoinedCallMessage(
                                    `Joined live call with ${call.name} (demo mode).`
                                  )
                                }
                                className="inline-flex items-center gap-1.5 h-[34px] px-3.5 rounded-[9px] bg-[#DC4C4C] text-[12.5px] font-medium text-white hover:bg-[#C63B3B] cursor-pointer"
                              >
                                <Video className="w-3.5 h-3.5" />
                                Join now
                              </button>
                            </>
                          )
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              setJoinedCallMessage(
                                `Viewing details for ${call.name} (${call.timeRange}).`
                              )
                            }
                            className="h-[34px] px-3.5 rounded-[9px] border border-[#E4E4E7] bg-white text-[12.5px] font-medium text-[#16151A] hover:bg-[#F8F8FA] cursor-pointer"
                          >
                            Details
                          </button>
                        )}

                        <button
                          type="button"
                          aria-label={`More options for ${call.name}`}
                          onClick={() => {
                            setOpenMenuCallId(menuOpen ? null : call.id);
                            setShowCancelAllBar(true);
                          }}
                          className="p-1.5 text-[#71717A] hover:text-[#16151A] hover:bg-[#F4F4F5] rounded-md cursor-pointer"
                        >
                          <MoreHorizontal className="w-4 h-4" />
                        </button>

                        {menuOpen && (
                          <div className="absolute right-0 top-10 z-20 w-44 rounded-[12px] border border-[#E6E6EB] bg-white py-1.5 shadow-lg">
                            <button
                              type="button"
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

            {/* C49: Cancel all upcoming calls action */}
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
        </div>

        {/* RIGHT COLUMN: Next Call Dark Card + AI Agent Card */}
        <aside className="space-y-4">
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
                <span className="w-9 h-9 rounded-full bg-white/12 text-white text-[13px] font-semibold flex items-center justify-center shrink-0">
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
                      setJoinedCallMessage(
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
                      setJoinedCallMessage(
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

          {/* AI Agent Summary Card */}
          <div className="rounded-[14px] border border-[#E6E6EB] bg-white px-4 py-3.5 flex items-center justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-[#52525B] mt-0.5 shrink-0" />
              <p className="text-[12.5px] font-medium text-[#16151A] leading-snug">
                Your AI agent spoke with 2 brands &mdash; Zomato and Lenskart
              </p>
            </div>
            <span className="inline-flex items-center gap-0.5 text-[12px] font-semibold text-[#16151A] shrink-0">
              View all <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </aside>
      </div>

      {/* C32: Declined + Refunded Toast with Undo */}
      {declinedNotice && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 inline-flex items-center gap-3 rounded-[12px] bg-[#16A34A] px-4 py-3 text-[13px] font-medium text-white shadow-[0_12px_32px_rgba(22,163,74,0.35)]"
        >
          <Check className="w-4 h-4 shrink-0" />
          <span>
            Request declined &middot; {declinedNotice.name.split(" ")[0]} is
            refunded {declinedNotice.price}
          </span>
          <button
            type="button"
            onClick={onUndoDecline}
            className="font-semibold underline underline-offset-2 hover:text-white/90 cursor-pointer"
          >
            Undo
          </button>
        </div>
      )}

      {/* C23: Fan Request Side Panel */}
      <RequestDetailsPanel
        request={selectedRequest}
        onClose={() => setSelectedRequest(null)}
        onDecline={(req) => {
          setSelectedRequest(null);
          setDecliningRequest(req);
        }}
        onAccept={(req) => {
          setSelectedRequest(null);
          onAcceptRequest(req);
        }}
      />

      {/* C36: Decline Request Modal */}
      <DeclineRequestModal
        request={decliningRequest}
        onCancel={() => setDecliningRequest(null)}
        onConfirmDecline={(req) => {
          setDecliningRequest(null);
          onDeclineRequest(req);
        }}
      />
    </div>
  );
}
