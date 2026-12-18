import { CreatorProfile } from "@/types/creator";

export const DEMO_JWT_STORAGE_KEY = "creators_app_demo_jwt";
export const DEMO_SESSION_STORAGE_KEY = "creators_app_demo_session";

export interface DemoSession {
  token: string;
  email: string;
  profile: CreatorProfile;
  createdAt: number;
}

function toBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

/**
 * Generates a clearly marked client-only demo JWT (unsigned, frontend demo only)
 * so the mock session persists across reloads without a backend.
 */
export function createDemoJwt(payload: {
  email: string;
  username: string;
}): string {
  const header = toBase64Url(JSON.stringify({ alg: "none", typ: "JWT" }));
  const nowSec = Math.floor(Date.now() / 1000);
  const body = toBase64Url(
    JSON.stringify({
      sub: payload.username || "creator-demo",
      email: payload.email,
      demo: true,
      iat: nowSec,
      exp: nowSec + 60 * 60 * 24 * 7,
    })
  );
  return `${header}.${body}.demo-local-only`;
}

export function saveDemoSession(params: {
  email: string;
  profile: CreatorProfile;
}): DemoSession {
  const token = createDemoJwt({
    email: params.email,
    username: params.profile.username || "aanya",
  });
  const session: DemoSession = {
    token,
    email: params.email,
    profile: params.profile,
    createdAt: Date.now(),
  };

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(DEMO_JWT_STORAGE_KEY, token);
      window.localStorage.setItem(
        DEMO_SESSION_STORAGE_KEY,
        JSON.stringify(session)
      );
    } catch {
      // Ignore storage quota/privacy-mode errors in demo mode
    }
  }

  return session;
}

export function readDemoSession(): DemoSession | null {
  if (typeof window === "undefined") return null;
  try {
    const token = window.localStorage.getItem(DEMO_JWT_STORAGE_KEY);
    const raw = window.localStorage.getItem(DEMO_SESSION_STORAGE_KEY);
    if (!token || !raw) return null;
    const parsed = JSON.parse(raw) as Partial<DemoSession>;
    if (!parsed.profile || typeof parsed.email !== "string") return null;
    return {
      token,
      email: parsed.email,
      profile: parsed.profile,
      createdAt: parsed.createdAt ?? Date.now(),
    };
  } catch {
    return null;
  }
}

export function clearDemoSession(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(DEMO_JWT_STORAGE_KEY);
    window.localStorage.removeItem(DEMO_SESSION_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
