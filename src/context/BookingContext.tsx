"use client";

import React, { createContext, useContext, useState } from "react";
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
  CallRequest,
  CallWindowState,
  DayAvailability,
  UnavailableRange,
  UpcomingCall,
} from "@/types/booking";

interface DeclinedRecord {
  request: CallRequest;
  index: number;
}

export interface BookingContextValue {
  requests: CallRequest[];
  upcomingCalls: UpcomingCall[];
  callWindowState: CallWindowState;
  setCallWindowState: React.Dispatch<React.SetStateAction<CallWindowState>>;
  lastDeclined: DeclinedRecord | null;
  weekly: DayAvailability[];
  unavailable: UnavailableRange[];
  rules: BookingRules;
  acceptRequest: (req: CallRequest) => void;
  declineRequest: (req: CallRequest) => void;
  undoDecline: () => void;
  cancelCall: (callId: string) => void;
  cancelAllCalls: () => void;
  saveAvailability: (payload: {
    weekly: DayAvailability[];
    unavailable: UnavailableRange[];
    rules: BookingRules;
  }) => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [requests, setRequests] = useState<CallRequest[]>(
    INITIAL_CALL_REQUESTS
  );
  const [upcomingCalls, setUpcomingCalls] = useState<UpcomingCall[]>(
    INITIAL_UPCOMING_CALLS
  );
  const [callWindowState, setCallWindowState] =
    useState<CallWindowState>("upcoming");
  const [lastDeclined, setLastDeclined] = useState<DeclinedRecord | null>(null);

  const [weekly, setWeekly] = useState<DayAvailability[]>(
    INITIAL_WEEKLY_AVAILABILITY
  );
  const [unavailable, setUnavailable] = useState<UnavailableRange[]>(
    INITIAL_UNAVAILABLE_RANGES
  );
  const [rules, setRules] = useState<BookingRules>(RECOMMENDED_BOOKING_RULES);

  const acceptRequest = (req: CallRequest) => {
    setRequests((prev) => prev.filter((r) => r.id !== req.id));
    setUpcomingCalls((prev) => [...prev, createUpcomingCallFromRequest(req)]);
  };

  const declineRequest = (req: CallRequest) => {
    const idx = requests.findIndex((r) => r.id === req.id);
    setLastDeclined({ request: req, index: Math.max(0, idx) });
    setRequests((prev) => prev.filter((r) => r.id !== req.id));
  };

  const undoDecline = () => {
    if (!lastDeclined) return;
    setRequests((prev) => {
      const next = [...prev];
      next.splice(lastDeclined.index, 0, lastDeclined.request);
      return next;
    });
    setLastDeclined(null);
  };

  const cancelCall = (callId: string) => {
    setUpcomingCalls((prev) => prev.filter((c) => c.id !== callId));
  };

  const cancelAllCalls = () => {
    setUpcomingCalls([]);
  };

  const saveAvailability = (payload: {
    weekly: DayAvailability[];
    unavailable: UnavailableRange[];
    rules: BookingRules;
  }) => {
    setWeekly(payload.weekly);
    setUnavailable(payload.unavailable);
    setRules(payload.rules);
  };

  const value: BookingContextValue = {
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
  };

  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  );
}

export function useBooking(): BookingContextValue {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking must be used inside <BookingProvider>.");
  }
  return ctx;
}

export function useOptionalBooking(): BookingContextValue | null {
  return useContext(BookingContext);
}
