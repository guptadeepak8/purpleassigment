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
      <div className="mb-[24px]">
        <h1 className="text-[18px] leading-[28px] font-medium text-[#353241]">
          Enter verification code
        </h1>
        <p className="mt-[4px] text-[16px] leading-[24px] text-[#5f5f69]">
          We sent a 6-digit code to {phone}.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div
          className="grid grid-cols-6 gap-[10px] sm:gap-[16px] sm:justify-between"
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
              className={`h-[52px] sm:h-[56px] w-full rounded-[8px] border text-center text-[20px] font-medium bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#18171d]/12 ${
                error
                  ? "border-[#d94848] text-[#d94848] focus:border-[#d94848]"
                  : "border-[#e2e0e6] text-[#17171c] focus:border-[#18171d]"
              }`}
            />
          ))}
        </div>

        {error && (
          <p
            id={errorId}
            role="alert"
            className="mt-3 flex items-center gap-1.5 text-[12px] text-[#d94848]"
          >
            <AlertTriangle
              className="w-3.5 h-3.5 shrink-0 text-[#5f5f69]"
              strokeWidth={1.8}
              aria-hidden="true"
            />
            <span>{error}</span>
          </p>
        )}

        <div className="my-[24px] text-center text-[14px] text-[#6c6c77]">
          Didn&apos;t get a code?{" "}
          {secondsLeft > 0 ? (
            <span className="text-[#353241] font-medium">
              Resend in {formattedTimer}
            </span>
          ) : (
            <button
              type="button"
              onClick={handleResend}
              className="text-[#18171d] font-semibold hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#592eff] rounded cursor-pointer"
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
