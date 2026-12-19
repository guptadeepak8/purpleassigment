"use client";

import React, { useState } from "react";
import { AlertTriangle, Plus, User } from "lucide-react";
import { ModalCard } from "@/components/ui/ModalCard";
import { InputField } from "@/components/ui/InputField";
import { Button } from "@/components/ui/Button";
import {
  getUsernameSuggestions,
  validateProfile,
} from "@/lib/validation";
import { CreatorProfile, ProfileValidationErrors } from "@/types/creator";

interface ProfileCompletionStepProps {
  profile: CreatorProfile;
  photoError?: string | null;
  onClearPhotoError?: () => void;
  onChange: (profile: CreatorProfile) => void;
  onOpenCropModal: () => void;
  onContinue: () => void;
}

export function ProfileCompletionStep({
  profile,
  photoError,
  onClearPhotoError,
  onChange,
  onOpenCropModal,
  onContinue,
}: ProfileCompletionStepProps) {
  const [errors, setErrors] = useState<ProfileValidationErrors>({});

  const activePhotoError = photoError || errors.photo || null;

  const isFilled =
    profile.firstName.trim().length > 0 &&
    profile.lastName.trim().length > 0 &&
    profile.username.trim().length > 0;

  const hasPhoto = Boolean(profile.avatarUrl);
  const isUsernameTakenError =
    errors.username === "This username is already taken.";

  const usernameSuggestions = isUsernameTakenError
    ? getUsernameSuggestions(
        profile.firstName,
        profile.lastName,
        profile.username
      )
    : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateProfile({
      firstName: profile.firstName,
      lastName: profile.lastName,
      username: profile.username,
      avatarUrl: profile.avatarUrl,
      requirePhoto: true,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    onClearPhotoError?.();
    onContinue();
  };

  const handleFieldChange = (
    field: "firstName" | "lastName" | "username",
    value: string
  ) => {
    const nextValue =
      field === "username" ? value.toLowerCase().replace(/\s+/g, "") : value;
    onChange({ ...profile, [field]: nextValue });
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleAvatarClick = () => {
    setErrors((prev) => ({ ...prev, photo: undefined }));
    onClearPhotoError?.();
    onOpenCropModal();
  };

  return (
    <ModalCard>
      <div className="text-center mb-6">
        <h1 className="text-[24px] font-bold tracking-[-0.02em] text-[#16151A]">
          Complete your profile
        </h1>
        <p className="mt-1.5 text-[13.5px] text-[#6B7280]">
          This is how fans will see you.
        </p>
      </div>

      {/* Avatar Upload Area */}
      <div className="flex flex-col items-center mb-6">
        {hasPhoto && profile.avatarUrl ? (
          <>
            <button
              type="button"
              onClick={handleAvatarClick}
              aria-label="Edit profile photo"
              className={`relative w-[76px] h-[76px] rounded-full overflow-hidden ring-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] focus-visible:ring-offset-2 cursor-pointer ${
                activePhotoError
                  ? "ring-[#DC2626]"
                  : "ring-[#E4E4E7] hover:ring-[#5B26F8]"
              }`}
            >
              <img
                src={profile.avatarUrl}
                alt={`${profile.firstName || "Creator"} avatar`}
                style={{
                  transform:
                    profile.avatarUrl === "/images/avatar.png"
                      ? undefined
                      : `scale(${profile.avatarZoom})`,
                }}
                className="w-full h-full object-cover"
              />
            </button>
            <button
              type="button"
              onClick={handleAvatarClick}
              className="mt-2.5 text-[12.5px] font-medium text-[#3F3F46] underline underline-offset-4 hover:text-[#16151A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] rounded cursor-pointer"
            >
              Replace Photo
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={handleAvatarClick}
            aria-label="Upload profile photo"
            className={`group relative w-[76px] h-[76px] rounded-full bg-[#D4D4D8] flex items-center justify-center hover:bg-[#C7C7CD] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] focus-visible:ring-offset-2 cursor-pointer ${
              activePhotoError ? "ring-[2px] ring-[#DC2626]" : ""
            }`}
          >
            <User className="w-8 h-8 text-[#52525B]" strokeWidth={1.75} />
            <span className="absolute bottom-0 right-0 w-[24px] h-[24px] rounded-full bg-[#27272A] text-white flex items-center justify-center shadow-sm group-hover:bg-[#16151A] transition-colors">
              <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
            </span>
          </button>
        )}

        {activePhotoError && (
          <p
            role="alert"
            className="mt-3 flex items-center justify-center gap-1.5 text-center text-[12px] text-[#DC2626]"
          >
            <AlertTriangle
              className="w-3.5 h-3.5 shrink-0 text-[#DC2626]"
              strokeWidth={1.8}
              aria-hidden="true"
            />
            <span>{activePhotoError}</span>
          </p>
        )}
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <InputField
            label="First Name"
            placeholder="First name"
            autoComplete="given-name"
            value={profile.firstName}
            onChange={(e) => handleFieldChange("firstName", e.target.value)}
            error={errors.firstName}
          />
          <InputField
            label="Last Name"
            placeholder="Last name"
            autoComplete="family-name"
            value={profile.lastName}
            onChange={(e) => handleFieldChange("lastName", e.target.value)}
            error={errors.lastName}
          />
        </div>

        <div>
          <InputField
            label="Username"
            placeholder="Choose a username"
            autoComplete="username"
            value={profile.username}
            onChange={(e) => handleFieldChange("username", e.target.value)}
            error={errors.username}
          />

          {usernameSuggestions.length > 0 && (
            <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-[12px] text-[#71717A]">
              <span>Try:</span>
              {usernameSuggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => handleFieldChange("username", suggestion)}
                  className="rounded-full bg-[#EFECE7] px-2.5 py-0.5 text-[11.5px] font-medium text-[#16151A] hover:bg-[#E4E0D8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] cursor-pointer"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}
        </div>

        <p className="text-center text-[12px] text-[#71717A] pt-0.5">
          creators.app/{profile.username.trim() || "username"}
        </p>

        <div className="pt-1">
          <Button
            type="submit"
            variant={hasPhoto && isFilled && !activePhotoError ? "accent" : "primary"}
            fullWidth
            isInactive={!isFilled}
            className={
              activePhotoError
                ? "!bg-[#8E8E98] !text-white hover:!bg-[#82828C]"
                : ""
            }
          >
            Continue
          </Button>
        </div>
      </form>
    </ModalCard>
  );
}
