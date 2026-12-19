"use client";

import React, { useState } from "react";
import { useOptionalAuth } from "@/context/AuthContext";
import { useBooking } from "@/context/BookingContext";
import {
  BookingsSubView,
  DashboardNavId,
  NotificationMode,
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
  const auth = useOptionalAuth();
  const {
    requests,
    upcomingCalls,
    callWindowState,
    setCallWindowState,
    lastDeclined,
    weekly,
    unavailable,
    rules,
    acceptRequest,
    declineRequest,
    undoDecline,
    cancelCall,
    cancelAllCalls,
    saveAvailability,
  } = useBooking();

  const [activeNav, setActiveNav] = useState<DashboardNavId>("bookings");
  const [subView, setSubView] = useState<BookingsSubView>(initialView);
  const [notificationMode, setNotificationMode] =
    useState<NotificationMode | null>(null);

  const ctxFullName = auth
    ? [auth.profile.firstName.trim(), auth.profile.lastName.trim()]
        .filter(Boolean)
        .join(" ")
    : "";

  const resolvedUsername =
    username || auth?.profile.username.trim() || "aanya";
  const resolvedCreatorName = creatorName || ctxFullName || "Karina Dang";
  const resolvedCreatorEmail =
    creatorEmail || auth?.sessionEmail || "karinadang.design@gmail.com";

  const firstName =
    resolvedUsername === "aanya"
      ? "Aanya"
      : resolvedCreatorName.split(" ")[0] || "Aanya";

  const handleSignOut = () => {
    auth?.signOutDemo();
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
        onSignOut={auth || onSignOut ? handleSignOut : undefined}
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
            onSaveAll={saveAvailability}
            onBackToBookings={() => setSubView("calls")}
          />
        ) : (
          <CallsLandingView
            requests={requests}
            upcomingCalls={upcomingCalls}
            callWindowState={callWindowState}
            onCallWindowStateChange={setCallWindowState}
            onAcceptRequest={acceptRequest}
            onDeclineRequest={declineRequest}
            onUndoDecline={undoDecline}
            declinedNotice={
              lastDeclined
                ? {
                    name: lastDeclined.request.name,
                    price: lastDeclined.request.price,
                  }
                : null
            }
            onCancelCall={cancelCall}
            onCancelAllCalls={cancelAllCalls}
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
