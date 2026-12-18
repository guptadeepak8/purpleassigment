export type AuthMethod = "email" | "phone";

export type FlowStep =
  | "landing"
  | "auth-entry"
  | "existing-password"
  | "reset-request"
  | "reset-sent"
  | "create-password"
  | "otp-verify"
  | "profile-completion"
  | "photo-crop"
  | "website-preview"
  | "bookings";

export type AccentColorId = "purple" | "charcoal" | "orange" | "red";
export type FontId = "geist" | "figtree" | "dm-sans" | "urbanist";

export interface AccentColorOption {
  id: AccentColorId;
  label: string;
  hex: string;
  hoverHex: string;
  eventGradient: string;
  badgeBg: string;
}

export interface FontOption {
  id: FontId;
  label: string;
  className: string;
}

export interface PreviewPost {
  id: string;
  visibility: "public" | "members";
  pinned?: boolean;
  timeAgo: string;
  type: "gallery" | "text";
  caption: string;
  extraCount?: number;
}

export interface SubscriptionTier {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
}

export interface UpcomingEvent {
  id: string;
  badge: string;
  title: string;
  schedule: string;
}

export interface CreatorProfile {
  firstName: string;
  lastName: string;
  username: string;
  avatarUrl: string | null;
  avatarZoom: number;
}

export interface ProfileValidationErrors {
  firstName?: string;
  lastName?: string;
  username?: string;
  photo?: string;
}
