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
import { useOptionalAppContext } from "@/context/AppContext";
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
  creatorEmail?: string;
  onSignOut?: () => void;
}

export function BookingsWorkspace({
  initialView = "calls",
  username,
  creatorName,
  creatorEmail,
  onSignOut,
}: BookingsWorkspaceProps) {
  const appCtx = useOptionalAppContext();

  const [activeNav, setActiveNav] = useState<DashboardNavId>("bookings");
  const [subView, setSubView] = useState<BookingsSubView>(initialView);
  const [notificationMode, setNotificationMode] =
    useState<NotificationMode | null>(null);

  // Fallback local state if rendered standalone outside <AppProvider> (e.g. unit tests)
  const [localRequests, setLocalRequests] = useState<CallRequest[]>(
    INITIAL_CALL_REQUESTS
  );
  const [localUpcoming, setLocalUpcoming] = useState<UpcomingCall[]>(
    INITIAL_UPCOMING_CALLS
  );
  const [localWindowState, setLocalWindowState] =
    useState<CallWindowState>("upcoming");
  const [localDeclined, setLocalDeclined] = useState<{
    request: CallRequest;
    index: number;
  } | null>(null);
  const [localWeekly, setLocalWeekly] = useState<DayAvailability[]>(
    INITIAL_WEEKLY_AVAILABILITY
  );
  const [localUnavailable, setLocalUnavailable] = useState<UnavailableRange[]>(
    INITIAL_UNAVAILABLE_RANGES
  );
  const [localRules, setLocalRules] = useState<BookingRules>(
    RECOMMENDED_BOOKING_RULES
  );

  const requests = appCtx ? appCtx.requests : localRequests;
  const upcomingCalls = appCtx ? appCtx.upcomingCalls : localUpcoming;
  const callWindowState = appCtx ? appCtx.callWindowState : localWindowState;
  const setCallWindowState = appCtx
    ? appCtx.setCallWindowState
    : setLocalWindowState;
  const lastDeclined = appCtx ? appCtx.lastDeclined : localDeclined;
  const weekly = appCtx ? appCtx.weekly : localWeekly;
  const unavailable = appCtx ? appCtx.unavailable : localUnavailable;
  const rules = appCtx ? appCtx.rules : localRules;

  const ctxFullName = appCtx
    ? [appCtx.profile.firstName.trim(), appCtx.profile.lastName.trim()]
        .filter(Boolean)
        .join(" ")
    : "";

  const resolvedUsername =
    username || appCtx?.profile.username.trim() || "aanya";
  const resolvedCreatorName = creatorName || ctxFullName || "Karina Dang";
  const resolvedCreatorEmail =
    creatorEmail || appCtx?.sessionEmail || "karinadang.design@gmail.com";

  const firstName =
    resolvedUsername === "aanya"
      ? "Aanya"
      : resolvedCreatorName.split(" ")[0] || "Aanya";

  const handleAcceptRequest = (req: CallRequest) => {
    if (appCtx) {
      appCtx.acceptRequest(req);
      return;
    }
    setLocalRequests((prev) => prev.filter((r) => r.id !== req.id));
    setLocalUpcoming((prev) => [...prev, createUpcomingCallFromRequest(req)]);
  };

  const handleDeclineRequest = (req: CallRequest) => {
    if (appCtx) {
      appCtx.declineRequest(req);
      return;
    }
    const idx = localRequests.findIndex((r) => r.id === req.id);
    setLocalDeclined({ request: req, index: Math.max(0, idx) });
    setLocalRequests((prev) => prev.filter((r) => r.id !== req.id));
  };

  const handleUndoDecline = () => {
    if (appCtx) {
      appCtx.undoDecline();
      return;
    }
    if (!localDeclined) return;
    setLocalRequests((prev) => {
      const next = [...prev];
      next.splice(localDeclined.index, 0, localDeclined.request);
      return next;
    });
    setLocalDeclined(null);
  };

  const handleCancelCall = (callId: string) => {
    if (appCtx) {
      appCtx.cancelCall(callId);
      return;
    }
    setLocalUpcoming((prev) => prev.filter((c) => c.id !== callId));
  };

  const handleCancelAllCalls = () => {
    if (appCtx) {
      appCtx.cancelAllCalls();
      return;
    }
    setLocalUpcoming([]);
  };

  const handleSaveAvailability = (payload: {
    weekly: DayAvailability[];
    unavailable: UnavailableRange[];
    rules: BookingRules;
  }) => {
    if (appCtx) {
      appCtx.saveAvailability(payload);
      return;
    }
    setLocalWeekly(payload.weekly);
    setLocalUnavailable(payload.unavailable);
    setLocalRules(payload.rules);
  };

  const handleSignOut = () => {
    appCtx?.signOutDemo();
    onSignOut?.();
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
        username={resolvedUsername}
        creatorName={resolvedCreatorName}
        creatorEmail={resolvedCreatorEmail}
        onSignOut={appCtx || onSignOut ? handleSignOut : undefined}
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
            username={resolvedUsername}
            savedWeekly={weekly}
            savedUnavailable={unavailable}
            savedRules={rules}
            onSaveAll={handleSaveAvailability}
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
