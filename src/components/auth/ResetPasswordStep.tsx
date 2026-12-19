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
        <div className="mb-[24px]">
          <h1 className="text-[18px] leading-[28px] font-medium text-[#353241]">
            Reset your password
          </h1>
          <p className="mt-[4px] text-[16px] leading-[24px] text-[#5f5f69]">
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
      <div className="mb-[24px]">
        <h1 className="text-[18px] leading-[28px] font-medium text-[#353241]">
          Check your inbox
        </h1>
        <p className="mt-[4px] text-[16px] leading-[24px] text-[#5f5f69]">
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

      <div className="mt-[20px] flex items-center gap-1 text-[14px] text-[#6c6c77]">
        <span>Didn&apos;t get it?</span>
        <button
          type="button"
          onClick={() => setResentCount((c) => c + 1)}
          className="font-semibold text-[#18171d] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#592eff] rounded cursor-pointer"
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
