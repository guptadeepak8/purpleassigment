"use client";

import React, { useState } from "react";
import { ModalCard } from "@/components/ui/ModalCard";
import { InputField } from "@/components/ui/InputField";
import { Button } from "@/components/ui/Button";
import { validateNewPassword } from "@/lib/validation";

interface CreatePasswordStepProps {
  email: string;
  onBack: () => void;
  onEditEmail: () => void;
  onCreateAccount: () => void;
}

export function CreatePasswordStep({
  email,
  onBack,
  onEditEmail,
  onCreateAccount,
}: CreatePasswordStepProps) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const isPasswordValid = validateNewPassword(password) === null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validateNewPassword(password);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError(null);
    onCreateAccount();
  };

  return (
    <ModalCard
      onBack={onBack}
      backLabel="Back to sign in"
      emailSummary={{ email, onEdit: onEditEmail }}
    >
      <div className="mb-6">
        <h1 className="text-lg leading-7 font-medium text-[#353241]">
          Create a password
        </h1>
        <p className="mt-1 text-base leading-6 text-[#5f5f69]">
          You&apos;re creating a new Creators.app account.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <InputField
          type="password"
          autoComplete="new-password"
          aria-label="Create a password"
          placeholder="Create a password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (error) setError(null);
          }}
          helperText="Use 8+ characters with a mix of letters, numbers & symbols."
          error={error}
          showPasswordToggle
        />

        <Button
          type="submit"
          variant="primary"
          fullWidth
          isInactive={!isPasswordValid}
        >
          Create Account
        </Button>
      </form>
    </ModalCard>
  );
}
