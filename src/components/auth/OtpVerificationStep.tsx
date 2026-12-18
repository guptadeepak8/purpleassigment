"use client";

import React, { useEffect, useRef, useState } from "react";
import { AlertTriangle } from "lucide-react";
import { ModalCard } from "@/components/ui/ModalCard";
import { Button } from "@/components/ui/Button";
import { validateOtp } from "@/data/mockData";

interface OtpVerificationStepProps {
  phone: string;
  onBack: () => void;
  onVerified: () => void;
}

export function OtpVerificationStep({
  phone,
  onBack,
  onVerified,
}: OtpVerificationStepProps) {
  const [digits, setDigits] = useState<string[]>(["", "", "", "", "", ""]);
  const [error, setError] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(30);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [secondsLeft]);

  const code = digits.join("");
  const isComplete = code.length === 6;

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
      for (let i = 0; i < 6 && i < cleaned.length; i++) {
        next[i] = cleaned[i];
      }
      setDigits(next);
      const focusIdx = Math.min(cleaned.length, 5);
      inputRefs.current[focusIdx]?.focus();
    } else {
      next[index] = cleaned;
      setDigits(next);
      if (index < 5) {
        inputRefs.current[index + 1]?.focus();
      }
    }
    if (error) setError(null);
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;
    const next = ["", "", "", "", "", ""];
    for (let i = 0; i < pasted.length; i++) {
      next[i] = pasted[i];
    }
    setDigits(next);
    setError(null);
    inputRefs.current[Math.min(pasted.length, 5)]?.focus();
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
              maxLength={6}
              aria-label={`Digit ${index + 1} of 6`}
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
              onClick={() => setSecondsLeft(30)}
              className="text-[#16151A] font-semibold hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] rounded cursor-pointer"
            >
              Resend code
            </button>
          )}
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
