"use client";

import React, { useState } from "react";
import { CalendarDays, Check, ChevronRight } from "lucide-react";
import {
  CallRequest,
  CallWindowState,
  NotificationMode,
  UpcomingCall,
} from "@/types/booking";
import { BookingStatsRow } from "@/components/booking/BookingStatsRow";
import { CallRequestCard } from "@/components/booking/CallRequestCard";
import { UpcomingCallsList } from "@/components/booking/UpcomingCallsList";
import { NextCallSidebarCard } from "@/components/booking/NextCallSidebarCard";
import { RequestDetailsPanel } from "@/components/booking/RequestDetailsPanel";
import { DeclineRequestModal } from "@/components/booking/DeclineRequestModal";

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

const CALL_WINDOW_OPTIONS: Array<{ id: CallWindowState; label: string }> = [
  { id: "upcoming", label: "2h 15m before" },
  { id: "join-open", label: "8 min (Join open)" },
  { id: "live", label: "Live now" },
];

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
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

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
          <CalendarDays className="w-4 h-4 text-[#52525B]" aria-hidden="true" />
          <span>Manage availability &amp; Pricing</span>
        </button>
      </div>

      <BookingStatsRow />

      {/* Demo Call Window & Toast Preview Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[10px] bg-[#F7F7F8] border border-[#ECECF0] px-3.5 py-2 text-[12px]">
        <span className="text-[#71717A] font-medium">Call window preview:</span>
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Preview call window states"
        >
          {CALL_WINDOW_OPTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={callWindowState === item.id}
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

      {statusMessage && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-center justify-between rounded-[12px] border border-[#BBF7D0] bg-[#F0FDF4] px-4 py-3 text-[13px] text-[#166534]"
        >
          <span>{statusMessage}</span>
          <button
            type="button"
            onClick={() => setStatusMessage(null)}
            className="text-[12px] font-semibold underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Main 2-Column Workspace */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_296px] gap-6 items-start">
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
                  Past calls{" "}
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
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
                  <CallRequestCard
                    key={req.id}
                    request={req}
                    onViewDetails={setSelectedRequest}
                    onDecline={setDecliningRequest}
                    onAccept={onAcceptRequest}
                  />
                ))}
              </div>
            )}
          </section>

          <UpcomingCallsList
            upcomingCalls={upcomingCalls}
            callWindowState={callWindowState}
            onCancelCall={onCancelCall}
            onCancelAllCalls={onCancelAllCalls}
            onStatusMessage={setStatusMessage}
          />
        </div>

        <NextCallSidebarCard
          nextCall={upcomingCalls[0] ?? null}
          callWindowState={callWindowState}
          onJoinAction={setStatusMessage}
        />
      </div>

      {/* C32: Declined + Refunded Toast with Undo */}
      {declinedNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 inline-flex items-center gap-3 rounded-[12px] bg-[#16A34A] px-4 py-3 text-[13px] font-medium text-white shadow-[0_12px_32px_rgba(22,163,74,0.35)]"
        >
          <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>
            Request declined &middot; {declinedNotice.name.split(" ")[0]} is
            refunded {declinedNotice.price}
          </span>
          <button
            type="button"
            onClick={onUndoDecline}
            className="font-semibold underline underline-offset-2 hover:text-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded cursor-pointer"
          >
            Undo
          </button>
        </div>
      )}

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
