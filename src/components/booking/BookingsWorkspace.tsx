"use client";

import React, { useState } from "react";
import {
  BookingRules,
  CallRequest,
  CallWindowState,
  DayAvailability,
  INITIAL_CALL_REQUESTS,
  INITIAL_UNAVAILABLE_RANGES,
  INITIAL_UPCOMING_CALLS,
  INITIAL_WEEKLY_AVAILABILITY,
  RECOMMENDED_BOOKING_RULES,
  UnavailableRange,
  UpcomingCall,
} from "@/data/bookingData";
import { DashboardNavId, DashboardShell } from "@/components/booking/DashboardShell";
import { BookingsIntroView } from "@/components/booking/BookingsIntroView";
import { CallsLandingView } from "@/components/booking/CallsLandingView";
import { AvailabilityView } from "@/components/booking/AvailabilityView";
import {
  CallNotificationToast,
  NotificationMode,
} from "@/components/booking/CallNotificationToast";

export type BookingsSubView = "intro" | "calls" | "availability";

interface BookingsWorkspaceProps {
  initialView?: BookingsSubView;
  username?: string;
  creatorName?: string;
}

export function BookingsWorkspace({
  initialView = "calls",
  username = "aanya",
  creatorName = "Karina Dang",
}: BookingsWorkspaceProps) {
  const [activeNav, setActiveNav] = useState<DashboardNavId>("bookings");
  const [subView, setSubView] = useState<BookingsSubView>(initialView);

  const [requests, setRequests] = useState<CallRequest[]>(
    INITIAL_CALL_REQUESTS
  );
  const [upcomingCalls, setUpcomingCalls] = useState<UpcomingCall[]>(
    INITIAL_UPCOMING_CALLS
  );
  const [callWindowState, setCallWindowState] =
    useState<CallWindowState>("upcoming");

  const [lastDeclined, setLastDeclined] = useState<{
    request: CallRequest;
    index: number;
  } | null>(null);

  const [weekly, setWeekly] = useState<DayAvailability[]>(
    INITIAL_WEEKLY_AVAILABILITY
  );
  const [unavailable, setUnavailable] = useState<UnavailableRange[]>(
    INITIAL_UNAVAILABLE_RANGES
  );
  const [rules, setRules] = useState<BookingRules>(RECOMMENDED_BOOKING_RULES);

  const [notificationMode, setNotificationMode] =
    useState<NotificationMode | null>(null);

  const firstName =
    username.trim() === "aanya"
      ? "Aanya"
      : creatorName.split(" ")[0] || "Aanya";

  const handleAcceptRequest = (req: CallRequest) => {
    setRequests((prev) => prev.filter((r) => r.id !== req.id));
    setUpcomingCalls((prev) => [
      ...prev,
      {
        id: `call-${req.id}`,
        dayTop: req.dateLabel.slice(0, 3).toUpperCase(),
        dayNum: req.dateLabel.match(/\d+/)?.[0] || "8",
        name: req.name,
        initials: req.initials,
        timeRange: req.dateLabel.split("·")[1]?.trim() || "4:00 – 4:30 PM",
        callType: req.callType,
        duration: req.duration,
        price: req.price,
      },
    ]);
  };

  const handleDeclineRequest = (req: CallRequest) => {
    const idx = requests.findIndex((r) => r.id === req.id);
    setLastDeclined({ request: req, index: Math.max(0, idx) });
    setRequests((prev) => prev.filter((r) => r.id !== req.id));
  };

  const handleUndoDecline = () => {
    if (!lastDeclined) return;
    setRequests((prev) => {
      const next = [...prev];
      next.splice(lastDeclined.index, 0, lastDeclined.request);
      return next;
    });
    setLastDeclined(null);
  };

  const handleCancelCall = (callId: string) => {
    setUpcomingCalls((prev) => prev.filter((c) => c.id !== callId));
  };

  const handleCancelAllCalls = () => {
    setUpcomingCalls([]);
  };

  return (
    <>
      <DashboardShell
        activeNav={activeNav}
        onSelectNav={(nav) => {
          setActiveNav(nav);
          if (nav === "bookings" && subView === "intro") {
            setSubView("calls");
          }
        }}
        username={username}
        creatorName={creatorName}
      >
        {activeNav === "home" ? (
          /* C51 / C51b Home placeholder view with live notification preview triggers */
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
                  onClick={() => setNotificationMode("starting-soon")}
                  className="h-[34px] px-3 rounded-[9px] border border-[#E4E4E7] bg-white text-[12px] font-medium text-[#16151A] hover:bg-[#F8F8FA] cursor-pointer"
                >
                  Preview 10m notification
                </button>
                <button
                  type="button"
                  onClick={() => setNotificationMode("live-now")}
                  className="h-[34px] px-3 rounded-[9px] border border-[#FECACA] bg-[#FEF2F2] text-[12px] font-medium text-[#DC2626] hover:bg-[#FEE2E2] cursor-pointer"
                >
                  Preview Live notification
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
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

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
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
        ) : subView === "intro" ? (
          <BookingsIntroView
            onSetupBookings={() => setSubView("availability")}
            onGoToCalls={() => setSubView("calls")}
          />
        ) : subView === "availability" ? (
          <AvailabilityView
            username={username}
            savedWeekly={weekly}
            savedUnavailable={unavailable}
            savedRules={rules}
            onSaveAll={({ weekly: w, unavailable: u, rules: r }) => {
              setWeekly(w);
              setUnavailable(u);
              setRules(r);
            }}
            onBackToBookings={() => setSubView("calls")}
          />
        ) : (
          <CallsLandingView
            requests={requests}
            upcomingCalls={upcomingCalls}
            callWindowState={callWindowState}
            onCallWindowStateChange={setCallWindowState}
            onAcceptRequest={handleAcceptRequest}
            onDeclineRequest={handleDeclineRequest}
            onUndoDecline={handleUndoDecline}
            declinedNotice={
              lastDeclined
                ? {
                    name: lastDeclined.request.name,
                    price: lastDeclined.request.price,
                  }
                : null
            }
            onCancelCall={handleCancelCall}
            onCancelAllCalls={handleCancelAllCalls}
            onOpenAvailability={() => setSubView("availability")}
            onTriggerNotification={(mode) => setNotificationMode(mode)}
          />
        )}
      </DashboardShell>

      <CallNotificationToast
        mode={notificationMode}
        onDismiss={() => setNotificationMode(null)}
        onPrimaryAction={() => {
          setActiveNav("bookings");
          setSubView("calls");
          setCallWindowState(
            notificationMode === "live-now" ? "live" : "join-open"
          );
          setNotificationMode(null);
        }}
      />
    </>
  );
}
