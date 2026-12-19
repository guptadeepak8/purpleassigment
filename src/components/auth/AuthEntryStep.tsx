"use client";

import React, { useState } from "react";
import { Mail, Smartphone } from "lucide-react";
import { ModalCard } from "@/components/ui/ModalCard";
import { InputField } from "@/components/ui/InputField";
import { Button } from "@/components/ui/Button";
import { AppleIcon, GoogleIcon } from "@/components/ui/svg";
import { validateEmail, validatePhone } from "@/lib/validation";
import { AuthMethod } from "@/types/creator";

export type { AuthMethod };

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
  showDemoHints?: boolean;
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
  showDemoHints = false,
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
    <ModalCard noPadding>
      <div className="px-6 pt-8 pb-6 sm:px-12 sm:pt-12 sm:pb-8">
        <div className="flex flex-col items-center text-center mb-6">
          <div
            className="w-18 h-18 rounded-full checkerboard-placeholder mb-6"
            aria-hidden="true"
          />
          <h1 className="text-xl leading-7 font-semibold text-[#353241]">
            Welcome to Creators.app
          </h1>
          <p className="mt-1 text-base leading-6 text-[#5f5f69]">
            Please sign in or sign up below.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-6">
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
                    className="inline-flex items-center gap-1.5 text-sm leading-5 font-medium text-[#5f5f69] hover:text-[#18171d] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#592eff] rounded cursor-pointer"
                  >
                    <Smartphone className="w-4 h-4" aria-hidden="true" />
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

              {showDemoHints && (
                <p className="text-center text-xs text-[#6c6c77] leading-relaxed">
                  Demo: pre-filled for existing login. Need a new account? Use{" "}
                  <button
                    type="button"
                    onClick={() => {
                      onEmailChange("new.creator@example.com");
                      if (error) setError(null);
                    }}
                    className="font-medium text-[#18171d] underline underline-offset-2 hover:text-[#592eff] cursor-pointer"
                  >
                    new.creator@example.com
                  </button>
                </p>
              )}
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
                    className="inline-flex items-center gap-1.5 text-sm leading-5 font-medium text-[#5f5f69] hover:text-[#18171d] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#592eff] rounded cursor-pointer"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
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
      </div>

      {method === "email" && (
        <div className="border-t border-[#f0eeeb] px-6 pt-6 pb-8 sm:px-12 sm:pt-8 sm:pb-12 space-y-3">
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
