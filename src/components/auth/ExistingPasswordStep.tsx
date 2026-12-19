"use client";

import React, { useState } from "react";
import { ModalCard } from "@/components/ui/ModalCard";
import { InputField } from "@/components/ui/InputField";
import { Button } from "@/components/ui/Button";
import { validateExistingPassword } from "@/lib/validation";

interface ExistingPasswordStepProps {
  email: string;
  onBack: () => void;
  onEditEmail: () => void;
  onForgotPassword: () => void;
  onLoginSuccess: () => void;
}

export function ExistingPasswordStep({
  email,
  onBack,
  onEditEmail,
  onForgotPassword,
  onLoginSuccess,
}: ExistingPasswordStepProps) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const isFilled = password.trim().length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validateExistingPassword(password);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError(null);
    onLoginSuccess();
  };

  return (
    <ModalCard
      onBack={onBack}
      backLabel="Back to sign in"
      emailSummary={{ email, onEdit: onEditEmail }}
    >
      <div className="mb-5">
        <h1 className="text-[18px] font-semibold tracking-[-0.01em] text-[#16151A]">
          Enter your password
        </h1>
        <p className="mt-1.5 text-[13.5px] text-[#6B7280]">
          Welcome back! Enter your password to continue.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <InputField
          type="password"
          autoComplete="current-password"
          aria-label="Password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (error) setError(null);
          }}
          error={error}
          showPasswordToggle
        />

        <div className="mt-3 mb-5 flex justify-end">
          <button
            type="button"
            onClick={onForgotPassword}
            className="text-[13px] font-semibold text-[#16151A] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] rounded cursor-pointer"
          >
            Forgot password?
          </button>
        </div>

        <Button
          type="submit"
          variant="primary"
          fullWidth
          isInactive={!isFilled}
        >
          Log In
        </Button>
      </form>
    </ModalCard>
  );
}
