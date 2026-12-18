"use client";

import React, { useState } from "react";
import { ModalCard } from "@/components/ui/ModalCard";
import { Button } from "@/components/ui/Button";

interface ResetPasswordStepProps {
  mode: "request" | "sent";
  email: string;
  onBack: () => void;
  onEditEmail: () => void;
  onSendResetLink: () => void;
  onBackToLogin: () => void;
}

export function ResetPasswordStep({
  mode,
  email,
  onBack,
  onEditEmail,
  onSendResetLink,
  onBackToLogin,
}: ResetPasswordStepProps) {
  const [resentCount, setResentCount] = useState(0);

  if (mode === "request") {
    return (
      <ModalCard
        onBack={onBack}
        backLabel="Back to password"
        emailSummary={{ email, onEdit: onEditEmail }}
      >
        <div className="mb-6">
          <h1 className="text-[18px] font-semibold tracking-[-0.01em] text-[#16151A]">
            Reset your password
          </h1>
          <p className="mt-1.5 text-[13.5px] text-[#6B7280]">
            We&apos;ll send a reset link to the email above.
          </p>
        </div>

        <Button
          type="button"
          variant="primary"
          fullWidth
          onClick={onSendResetLink}
        >
          Send Reset Link
        </Button>
      </ModalCard>
    );
  }

  return (
    <ModalCard
      onBack={onBack}
      backLabel="Back to reset password"
      emailSummary={{ email, onEdit: onEditEmail }}
    >
      <div className="mb-6">
        <h1 className="text-[18px] font-semibold tracking-[-0.01em] text-[#16151A]">
          Check your inbox
        </h1>
        <p className="mt-1.5 text-[13.5px] text-[#6B7280]">
          We&apos;ve sent a password reset link to {email}.
        </p>
      </div>

      <Button
        type="button"
        variant="primary"
        fullWidth
        onClick={onBackToLogin}
      >
        Back to Log In
      </Button>

      <div className="mt-5 flex items-center gap-1 text-[12.5px] text-[#71717A]">
        <span>Didn&apos;t get it?</span>
        <button
          type="button"
          onClick={() => setResentCount((c) => c + 1)}
          className="text-[#52525B] hover:text-[#16151A] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] rounded cursor-pointer"
        >
          Resend link
        </button>
        {resentCount > 0 && (
          <span className="ml-1 text-[#16A34A] font-medium" role="status">
            (Sent)
          </span>
        )}
      </div>
    </ModalCard>
  );
}
