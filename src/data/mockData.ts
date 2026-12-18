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

/**
 * Mock existing accounts for demonstrating both 3b (Existing Account)
 * and 3c (New Account) email branches.
 */
export const EXISTING_DEMO_EMAILS = ["aanya@example.com"];

/**
 * Entering this 6-digit code in the OTP step triggers the Figma
 * "Incorrect Code" error state for demonstration.
 */
export const INVALID_DEMO_OTP = "000000";

/**
 * Demo usernames treated as already taken in Profile Completion (3f).
 */
export const TAKEN_DEMO_USERNAMES = ["aanya", "admin", "creators"];

export const MAX_AVATAR_BYTES = 5 * 1024 * 1024;
export const ALLOWED_AVATAR_TYPES = ["image/png", "image/jpeg", "image/jpg"];

export const DEFAULT_EXISTING_PROFILE: CreatorProfile = {
  firstName: "Aanya",
  lastName: "Kapoor",
  username: "aanya",
  avatarUrl: "/images/avatar.png",
  avatarZoom: 1,
};

export const ACCENT_COLORS: AccentColorOption[] = [
  {
    id: "purple",
    label: "Purple",
    hex: "#5B26F8",
    hoverHex: "#4B1DE0",
    eventGradient:
      "linear-gradient(145deg, #6328FA 0%, #3E15A8 52%, #19093D 100%)",
    badgeBg: "rgba(255, 255, 255, 0.16)",
  },
  {
    id: "charcoal",
    label: "Charcoal",
    hex: "#0A0A0C",
    hoverHex: "#242429",
    eventGradient:
      "linear-gradient(145deg, #323238 0%, #1B1B1F 55%, #09090B 100%)",
    badgeBg: "rgba(255, 255, 255, 0.14)",
  },
  {
    id: "orange",
    label: "Orange",
    hex: "#F95700",
    hoverHex: "#DF4E00",
    eventGradient:
      "linear-gradient(145deg, #FF6A1A 0%, #C73F00 55%, #4A1700 100%)",
    badgeBg: "rgba(255, 255, 255, 0.18)",
  },
  {
    id: "red",
    label: "Red",
    hex: "#E11D24",
    hoverHex: "#C6181E",
    eventGradient:
      "linear-gradient(145deg, #F02E35 0%, #A91218 55%, #3E070A 100%)",
    badgeBg: "rgba(255, 255, 255, 0.18)",
  },
];

export const FONT_OPTIONS: FontOption[] = [
  { id: "geist", label: "Geist", className: "font-preview-geist" },
  { id: "figtree", label: "Figtree", className: "font-preview-figtree" },
  { id: "dm-sans", label: "DM Sans", className: "font-preview-dm-sans" },
  { id: "urbanist", label: "Urbanist", className: "font-preview-urbanist" },
];

export const SAMPLE_HIGHLIGHTS = [
  "Yoga",
  "Recipes",
  "Studio",
  "Q&A",
  "Travel",
  "Tips",
];

export const SAMPLE_POSTS: PreviewPost[] = [
  {
    id: "post-1",
    visibility: "public",
    pinned: true,
    timeAgo: "1h ago",
    type: "gallery",
    caption: "Sunday market haul + what's in my studio bag this week",
    extraCount: 3,
  },
  {
    id: "post-2",
    visibility: "members",
    timeAgo: "2h ago",
    type: "text",
    caption:
      "Three things I wish someone told me before my first year of teaching yoga: your body will not look like your students' bodies, rest is a practice not a reward, and the...",
  },
  {
    id: "post-3",
    visibility: "public",
    timeAgo: "5h ago",
    type: "gallery",
    caption: "Studio shoot",
  },
];

export const SAMPLE_UPCOMING_EVENT: UpcomingEvent = {
  id: "evt-1",
  badge: "UPCOMING EVENT",
  title: "Live Q&A: Building a Slow Morning Routine",
  schedule: "Sun, Aug 24 · 7:00 PM",
};

export const SAMPLE_SUBSCRIPTIONS: SubscriptionTier[] = [
  {
    id: "tier-community",
    name: "Community",
    price: "₹199",
    period: "/mo",
    description: "Community posts & Lives",
  },
  {
    id: "tier-inner-circle",
    name: "Inner Circle",
    price: "₹599",
    period: "/mo",
    description: "Everything + 1:1 access",
  },
];

/* -------------------------------------------------------------------------- */
/* Validation Helpers                                                         */
/* -------------------------------------------------------------------------- */

export function validateEmail(email: string): string | null {
  const trimmed = email.trim();
  if (!trimmed) {
    return "Please enter a valid email address.";
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmed)) {
    return "Please enter a valid email address.";
  }
  return null;
}

export function validatePhone(phone: string): string | null {
  const trimmed = phone.trim();
  if (!trimmed) {
    return "Mobile number is required.";
  }
  const digits = trimmed.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) {
    return "Enter a valid mobile number with at least 10 digits.";
  }
  return null;
}

export function validateExistingPassword(password: string): string | null {
  if (!password.trim()) {
    return "Password is required.";
  }
  return null;
}

export function validateNewPassword(password: string): string | null {
  if (!password) {
    return "Password must be 8+ characters and include a letter, a number, and a symbol.";
  }
  const hasMinLength = password.length >= 8;
  const hasLetter = /[A-Za-z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSymbol = /[^A-Za-z0-9]/.test(password);

  if (!hasMinLength || !hasLetter || !hasNumber || !hasSymbol) {
    return "Password must be 8+ characters and include a letter, a number, and a symbol.";
  }
  return null;
}

export function validateOtp(code: string): string | null {
  const cleaned = code.replace(/\D/g, "");
  if (cleaned.length !== 6) {
    return "Enter the 6-digit verification code.";
  }
  if (cleaned === INVALID_DEMO_OTP) {
    return "That code didn't match. Try again.";
  }
  return null;
}

export interface ProfileValidationErrors {
  firstName?: string;
  lastName?: string;
  username?: string;
  photo?: string;
}

export function isUsernameTaken(username: string): boolean {
  return TAKEN_DEMO_USERNAMES.includes(username.trim().toLowerCase());
}

export function getUsernameSuggestions(
  firstName: string,
  lastName: string,
  username: string
): string[] {
  const first = (firstName.trim() || username.trim() || "creator")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
  const last = lastName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

  if (last) {
    return [`${first}.${last}`, `${first}_${last[0]}`, `its${first}`];
  }
  return [`${first}.studio`, `${first}_official`, `its${first}`];
}

export function validateAvatarFile(file: {
  type: string;
  size: number;
}): string | null {
  const validType = ALLOWED_AVATAR_TYPES.includes(file.type.toLowerCase());
  const validSize = file.size <= MAX_AVATAR_BYTES;
  if (!validType || !validSize) {
    return "This file is too large. Please use a PNG or JPG under 5MB.";
  }
  return null;
}

export function validateProfile(fields: {
  firstName: string;
  lastName: string;
  username: string;
  avatarUrl?: string | null;
  requirePhoto?: boolean;
}): ProfileValidationErrors {
  const errors: ProfileValidationErrors = {};
  if (!fields.firstName.trim()) {
    errors.firstName = "First name is required.";
  }
  if (!fields.lastName.trim()) {
    errors.lastName = "Last name is required.";
  }
  const username = fields.username.trim();
  if (!username) {
    errors.username = "Username is required.";
  } else if (!/^[a-zA-Z0-9._-]{3,30}$/.test(username)) {
    errors.username =
      "Use 3-30 letters, numbers, dots, underscores, or hyphens.";
  } else if (isUsernameTaken(username)) {
    errors.username = "This username is already taken.";
  }
  if (fields.requirePhoto && !fields.avatarUrl) {
    errors.photo = "A profile photo is required";
  }
  return errors;
}

export function isExistingAccount(email: string): boolean {
  return EXISTING_DEMO_EMAILS.includes(email.trim().toLowerCase());
}
