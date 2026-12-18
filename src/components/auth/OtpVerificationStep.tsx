"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { AlertTriangle } from "lucide-react";
import { ModalCard } from "@/components/ui/ModalCard";
import { Button } from "@/components/ui/Button";
import { validateOtp } from "@/lib/validation";

interface OtpVerificationStepProps {
  phone: string;
  onBack: () => void;
  onVerified: () => void;
}

const OTP_LENGTH = 6;
const EMPTY_DIGITS = ["", "", "", "", "", ""];

export function OtpVerificationStep({
  phone,
  onBack,
  onVerified,
}: OtpVerificationStepProps) {
  const [digits, setDigits] = useState<string[]>(EMPTY_DIGITS);
  const [error, setError] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [resendAnnouncement, setResendAnnouncement] = useState<string | null>(
    null
  );
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const errorId = useId();

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = window.setTimeout(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [secondsLeft]);

  const code = digits.join("");
  const isComplete = code.length === OTP_LENGTH;

  const focusBox = (index: number) => {
    const clamped = Math.max(0, Math.min(OTP_LENGTH - 1, index));
    inputRefs.current[clamped]?.focus();
  };

  const handleDigitChange = (index: number, rawValue: string) => {
    const cleaned = rawValue.replace(/\D/g, "");
    if (!cleaned) {
      const next = [...digits];
      next[index] = "";
      setDigits(next);
      return;
    }

    const next = [...digits];
    if (cleaned.length > 1) {
      for (let i = 0; i < OTP_LENGTH && i < cleaned.length; i++) {
        next[i] = cleaned[i];
      }
      setDigits(next);
      focusBox(cleaned.length);
    } else {
      next[index] = cleaned;
      setDigits(next);
      if (index < OTP_LENGTH - 1) {
        focusBox(index + 1);
      }
    }
    if (error) setError(null);
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      focusBox(index - 1);
    } else if (e.key === "ArrowLeft" && index > 0) {
      e.preventDefault();
      focusBox(index - 1);
    } else if (e.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      e.preventDefault();
      focusBox(index + 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      focusBox(0);
    } else if (e.key === "End") {
      e.preventDefault();
      focusBox(OTP_LENGTH - 1);
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH);
    if (!pasted) return;
    const next = [...EMPTY_DIGITS];
    for (let i = 0; i < pasted.length; i++) {
      next[i] = pasted[i];
    }
    setDigits(next);
    setError(null);
    focusBox(pasted.length);
  };

  const handleResend = () => {
    setSecondsLeft(30);
    setResendAnnouncement(`New verification code sent to ${phone}.`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validateOtp(code);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError(null);
    onVerified();
  };

  const formattedTimer = `00:${String(secondsLeft).padStart(2, "0")}`;

  return (
    <ModalCard onBack={onBack} backLabel="Back to mobile number">
      <div className="mb-6">
        <h1 className="text-[18px] font-semibold tracking-[-0.01em] text-[#16151A]">
          Enter verification code
        </h1>
        <p className="mt-1.5 text-[13.5px] text-[#6B7280]">
          We sent a 6-digit code to {phone}.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div
          className="grid grid-cols-6 gap-2.5 sm:gap-3"
          role="group"
          aria-label="6-digit verification code"
        >
          {digits.map((digit, index) => (
            <input
              key={index}
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              type="text"
              inputMode="numeric"
              autoComplete={index === 0 ? "one-time-code" : "off"}
              maxLength={OTP_LENGTH}
              aria-label={`Digit ${index + 1} of ${OTP_LENGTH}`}
              aria-invalid={error ? "true" : undefined}
              aria-describedby={error ? errorId : undefined}
              value={digit}
              onChange={(e) => handleDigitChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={handlePaste}
              className={`h-[52px] w-full rounded-[10px] border text-center text-[18px] font-medium bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#16151A]/15 ${
                error
                  ? "border-[#DC2626] text-[#DC2626] focus:border-[#DC2626]"
                  : "border-[#D4D4D8] text-[#16151A] focus:border-[#16151A]"
              }`}
            />
          ))}
        </div>

        {error && (
          <p
            id={errorId}
            role="alert"
            className="mt-3 flex items-center gap-1.5 text-[12px] text-[#DC2626]"
          >
            <AlertTriangle
              className="w-3.5 h-3.5 shrink-0 text-[#52525B]"
              strokeWidth={1.8}
              aria-hidden="true"
            />
            <span>{error}</span>
          </p>
        )}

        <div className="my-5 text-center text-[12.5px] text-[#71717A]">
          Didn&apos;t get a code?{" "}
          {secondsLeft > 0 ? (
            <span className="text-[#16151A] font-medium">
              Resend in {formattedTimer}
            </span>
          ) : (
            <button
              type="button"
              onClick={handleResend}
              className="text-[#16151A] font-semibold hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] rounded cursor-pointer"
            >
              Resend code
            </button>
          )}
          <span className="sr-only" aria-live="polite">
            {resendAnnouncement}
          </span>
        </div>

        <Button
          type="submit"
          variant="primary"
          fullWidth
          isInactive={!isComplete}
        >
          Verify
        </Button>
      </form>
    </ModalCard>
  );
}
