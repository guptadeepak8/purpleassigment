"use client";

import React, { useState } from "react";
import {
  INITIAL_CALL_REQUESTS,
  INITIAL_UNAVAILABLE_RANGES,
  INITIAL_UPCOMING_CALLS,
  INITIAL_WEEKLY_AVAILABILITY,
  RECOMMENDED_BOOKING_RULES,
} from "@/data/bookingData";
import { createUpcomingCallFromRequest } from "@/lib/bookingFormatters";
import {
  BookingRules,
  BookingsSubView,
  CallRequest,
  CallWindowState,
  DashboardNavId,
  DayAvailability,
  NotificationMode,
  UnavailableRange,
  UpcomingCall,
} from "@/types/booking";
import { DashboardShell } from "@/components/booking/DashboardShell";
import { BookingsIntroView } from "@/components/booking/BookingsIntroView";
import { CallsLandingView } from "@/components/booking/CallsLandingView";
import { AvailabilityView } from "@/components/booking/AvailabilityView";
import { DashboardHomePlaceholder } from "@/components/booking/DashboardHomePlaceholder";
import { CallNotificationToast } from "@/components/booking/CallNotificationToast";

export type { BookingsSubView };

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
    setUpcomingCalls((prev) => [...prev, createUpcomingCallFromRequest(req)]);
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
          <DashboardHomePlaceholder
            firstName={firstName}
            onPreviewNotification={setNotificationMode}
          />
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
            onTriggerNotification={setNotificationMode}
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
