"use client";

import React, { useState } from "react";
import { Mail, Smartphone } from "lucide-react";
import { ModalCard } from "@/components/ui/ModalCard";
import { InputField } from "@/components/ui/InputField";
import { Button } from "@/components/ui/Button";
import { validateEmail, validatePhone } from "@/data/mockData";

export type AuthMethod = "email" | "phone";

interface AuthEntryStepProps {
  method: AuthMethod;
  email: string;
  phone: string;
  onMethodChange: (method: AuthMethod) => void;
  onEmailChange: (email: string) => void;
  onPhoneChange: (phone: string) => void;
  onContinueEmail: (email: string) => void;
  onSendCode: (phone: string) => void;
  onSocialAuth: (provider: "Google" | "Apple") => void;
}

function GoogleIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 000 10.76l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg width="16" height="17" viewBox="0 0 17 20" fill="currentColor" aria-hidden="true">
      <path d="M13.97 10.6c-.02-2.18 1.78-3.23 1.86-3.28-1.02-1.49-2.6-1.69-3.16-1.71-1.34-.14-2.62.79-3.3.79-.69 0-1.74-.77-2.86-.75-1.47.02-2.83.86-3.59 2.18-1.54 2.67-.39 6.62 1.1 8.78.73 1.06 1.6 2.25 2.75 2.21 1.1-.04 1.52-.71 2.86-.71 1.33 0 1.71.71 2.87.69 1.19-.02 1.94-1.08 2.66-2.14.84-1.23 1.19-2.42 1.21-2.48-.03-.01-2.37-.91-2.4-3.58zM11.77 4.21c.61-.74 1.02-1.76.91-2.79-.88.04-1.95.59-2.58 1.33-.56.65-1.06 1.7-.92 2.7.98.08 1.98-.5 2.59-1.24z" />
    </svg>
  );
}

export function AuthEntryStep({
  method,
  email,
  phone,
  onMethodChange,
  onEmailChange,
  onPhoneChange,
  onContinueEmail,
  onSendCode,
  onSocialAuth,
}: AuthEntryStepProps) {
  const [error, setError] = useState<string | null>(null);

  const isEmailFilled = email.trim().length > 0;
  const isPhoneFilled = phone.trim().length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (method === "email") {
      const validationError = validateEmail(email);
      if (validationError) {
        setError(validationError);
        return;
      }
      setError(null);
      onContinueEmail(email.trim());
    } else {
      const validationError = validatePhone(phone);
      if (validationError) {
        setError(validationError);
        return;
      }
      setError(null);
      onSendCode(phone.trim());
    }
  };

  const handleSwitchMethod = (next: AuthMethod) => {
    setError(null);
    onMethodChange(next);
  };

  return (
    <ModalCard>
      <div className="flex flex-col items-center text-center mb-6">
        <div
          className="w-[56px] h-[56px] rounded-full checkerboard-placeholder mb-5"
          aria-hidden="true"
        />
        <h1 className="text-[20px] font-semibold tracking-[-0.015em] text-[#16151A]">
          Welcome to Creators.app
        </h1>
        <p className="mt-1.5 text-[13.5px] text-[#6B7280]">
          Please sign in or sign up below.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {method === "email" ? (
          <>
            <InputField
              label="Email"
              type="email"
              autoComplete="email"
              placeholder="aanya@example.com"
              value={email}
              onChange={(e) => {
                onEmailChange(e.target.value);
                if (error) setError(null);
              }}
              error={error}
              labelAction={
                <button
                  type="button"
                  onClick={() => handleSwitchMethod("phone")}
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#52525B] hover:text-[#16151A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] rounded cursor-pointer"
                >
                  <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                  Use Mobile Number
                </button>
              }
            />

            <Button
              type="submit"
              variant="primary"
              fullWidth
              isInactive={!isEmailFilled}
            >
              Continue with Email
            </Button>
          </>
        ) : (
          <>
            <InputField
              label="Mobile number"
              type="tel"
              autoComplete="tel"
              placeholder="+91 00000 00000"
              value={phone}
              onChange={(e) => {
                onPhoneChange(e.target.value);
                if (error) setError(null);
              }}
              error={error}
              labelAction={
                <button
                  type="button"
                  onClick={() => handleSwitchMethod("email")}
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#52525B] hover:text-[#16151A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] rounded cursor-pointer"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  Use Email
                </button>
              }
            />

            <Button
              type="submit"
              variant="primary"
              fullWidth
              isInactive={!isPhoneFilled}
            >
              Send Code
            </Button>
          </>
        )}
      </form>

      {method === "email" && (
        <div className="mt-6 pt-6 border-t border-[#EFEFF2] space-y-3">
          <Button
            type="button"
            variant="social"
            fullWidth
            onClick={() => onSocialAuth("Google")}
          >
            <GoogleIcon />
            <span>Sign in with Google</span>
          </Button>
          <Button
            type="button"
            variant="social"
            fullWidth
            onClick={() => onSocialAuth("Apple")}
          >
            <AppleIcon />
            <span>Sign in with Apple</span>
          </Button>
        </div>
      )}
    </ModalCard>
  );
}
