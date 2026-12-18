import { ProfileValidationErrors } from "@/types/creator";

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
  const errorMessage =
    "Password must be 8+ characters and include a letter, a number, and a symbol.";
  if (!password) {
    return errorMessage;
  }
  const hasMinLength = password.length >= 8;
  const hasLetter = /[A-Za-z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSymbol = /[^A-Za-z0-9]/.test(password);

  if (!hasMinLength || !hasLetter || !hasNumber || !hasSymbol) {
    return errorMessage;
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
