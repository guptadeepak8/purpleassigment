"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  EMPTY_CREATOR_PROFILE,
} from "@/data/mockData";
import {
  INITIAL_CALL_REQUESTS,
  INITIAL_UNAVAILABLE_RANGES,
  INITIAL_UPCOMING_CALLS,
  INITIAL_WEEKLY_AVAILABILITY,
  RECOMMENDED_BOOKING_RULES,
} from "@/data/bookingData";
import { createUpcomingCallFromRequest } from "@/lib/bookingFormatters";
import {
  clearDemoSession,
  readDemoSession,
  saveDemoSession,
} from "@/lib/mockSession";
import { CreatorProfile } from "@/types/creator";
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

export interface AppContextValue {
  // Auth / Creator Session (backed by localStorage mock JWT)
  hydrated: boolean;
  isAuthenticated: boolean;
  demoJwt: string | null;
  sessionEmail: string;
  profile: CreatorProfile;
  setProfile: React.Dispatch<React.SetStateAction<CreatorProfile>>;
  signInDemo: (params: { email: string; profile: CreatorProfile }) => void;
  signOutDemo: () => void;

  // Shared Bookings & Availability State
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

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [demoJwt, setDemoJwt] = useState<string | null>(null);
  const [sessionEmail, setSessionEmail] = useState("");
  const [profile, setProfile] = useState<CreatorProfile>(EMPTY_CREATOR_PROFILE);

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

  // Hydrate persisted mock JWT session on client mount
  useEffect(() => {
    const existing = readDemoSession();
    if (existing) {
      setDemoJwt(existing.token);
      setSessionEmail(existing.email);
      setProfile(existing.profile);
    }
    setHydrated(true);
  }, []);

  const signInDemo = (params: { email: string; profile: CreatorProfile }) => {
    const saved = saveDemoSession(params);
    setDemoJwt(saved.token);
    setSessionEmail(saved.email);
    setProfile(saved.profile);
  };

  const signOutDemo = () => {
    clearDemoSession();
    setDemoJwt(null);
    setSessionEmail("");
    setProfile(EMPTY_CREATOR_PROFILE);
  };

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

  const value: AppContextValue = {
    hydrated,
    isAuthenticated: Boolean(demoJwt),
    demoJwt,
    sessionEmail,
    profile,
    setProfile,
    signInDemo,
    signOutDemo,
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

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useAppContext must be used inside <AppProvider>.");
  }
  return ctx;
}

export function useOptionalAppContext(): AppContextValue | null {
  return useContext(AppContext);
}
