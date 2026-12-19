"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { EMPTY_CREATOR_PROFILE } from "@/data/mockData";
import {
  clearDemoSession,
  readDemoSession,
  saveDemoSession,
} from "@/lib/mockSession";
import { CreatorProfile } from "@/types/creator";

export interface AuthContextValue {
  hydrated: boolean;
  isAuthenticated: boolean;
  demoJwt: string | null;
  sessionEmail: string;
  profile: CreatorProfile;
  setProfile: React.Dispatch<React.SetStateAction<CreatorProfile>>;
  signInDemo: (params: { email: string; profile: CreatorProfile }) => void;
  signOutDemo: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [demoJwt, setDemoJwt] = useState<string | null>(null);
  const [sessionEmail, setSessionEmail] = useState("");
  const [profile, setProfile] = useState<CreatorProfile>(EMPTY_CREATOR_PROFILE);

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

  const value: AuthContextValue = {
    hydrated,
    isAuthenticated: Boolean(demoJwt),
    demoJwt,
    sessionEmail,
    profile,
    setProfile,
    signInDemo,
    signOutDemo,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside <AuthProvider>.");
  }
  return ctx;
}

export function useOptionalAuth(): AuthContextValue | null {
  return useContext(AuthContext);
}
