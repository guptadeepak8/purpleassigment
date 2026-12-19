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
  const [password, setPassword] = useState("demo1234");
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
      <div className="mb-6">
        <h1 className="text-lg leading-7 font-medium text-[#353241]">
          Enter your password
        </h1>
        <p className="mt-1 text-base leading-6 text-[#5f5f69]">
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

        <div className="mt-3 mb-6 flex justify-end">
          <button
            type="button"
            onClick={onForgotPassword}
            className="text-base leading-6 font-semibold text-[#18171d] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#592eff] rounded cursor-pointer"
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
