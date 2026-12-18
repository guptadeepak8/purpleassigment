"use client";

import React, { useState } from "react";
import { LandingBackdrop } from "@/components/LandingBackdrop";
import { AuthEntryStep, AuthMethod } from "@/components/auth/AuthEntryStep";
import { ExistingPasswordStep } from "@/components/auth/ExistingPasswordStep";
import { ResetPasswordStep } from "@/components/auth/ResetPasswordStep";
import { CreatePasswordStep } from "@/components/auth/CreatePasswordStep";
import { OtpVerificationStep } from "@/components/auth/OtpVerificationStep";
import { ProfileCompletionStep } from "@/components/onboarding/ProfileCompletionStep";
import { PhotoCropModal } from "@/components/onboarding/PhotoCropModal";
import { WebsitePreviewStep } from "@/components/preview/WebsitePreviewStep";
import {
  BookingsSubView,
  BookingsWorkspace,
} from "@/components/booking/BookingsWorkspace";
import {
  CreatorProfile,
  DEFAULT_EXISTING_PROFILE,
  isExistingAccount,
} from "@/data/mockData";

export type FlowStep =
  | "landing"
  | "auth-entry"
  | "existing-password"
  | "reset-request"
  | "reset-sent"
  | "create-password"
  | "otp-verify"
  | "profile-completion"
  | "photo-crop"
  | "website-preview"
  | "bookings";

const EMPTY_PROFILE: CreatorProfile = {
  firstName: "",
  lastName: "",
  username: "",
  avatarUrl: null,
  avatarZoom: 1,
};

interface CreatorFlowAppProps {
  initialStep?: FlowStep;
}

export function CreatorFlowApp({
  initialStep = "landing",
}: CreatorFlowAppProps = {}) {
  const [step, setStep] = useState<FlowStep>(initialStep);
  const [authMethod, setAuthMethod] = useState<AuthMethod>("email");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [profile, setProfile] = useState<CreatorProfile>(EMPTY_PROFILE);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [bookingsInitialView, setBookingsInitialView] =
    useState<BookingsSubView>("calls");

  const handleContinueEmail = (submittedEmail: string) => {
    setEmail(submittedEmail);
    if (isExistingAccount(submittedEmail)) {
      setStep("existing-password");
    } else {
      setStep("create-password");
    }
  };

  const handleSendCode = (submittedPhone: string) => {
    setPhone(submittedPhone);
    setStep("otp-verify");
  };

  const handleSocialAuth = (provider: "Google" | "Apple") => {
    setEmail(
      provider === "Google" ? "creator.google@example.com" : "creator.apple@example.com"
    );
    setProfile(EMPTY_PROFILE);
    setStep("profile-completion");
  };

  const handleExistingLoginSuccess = () => {
    setProfile(DEFAULT_EXISTING_PROFILE);
    setStep("website-preview");
  };

  const handleStartOver = () => {
    setEmail("");
    setPhone("");
    setAuthMethod("email");
    setProfile(EMPTY_PROFILE);
    setPhotoError(null);
    setStep("auth-entry");
  };

  if (step === "website-preview") {
    return (
      <WebsitePreviewStep
        profile={profile}
        onStartOver={handleStartOver}
        onContinueToBookings={(initialView) => {
          setBookingsInitialView(initialView);
          setStep("bookings");
        }}
      />
    );
  }

  if (step === "bookings") {
    const fullName =
      [profile.firstName.trim(), profile.lastName.trim()]
        .filter(Boolean)
        .join(" ") || "Karina Dang";
    return (
      <BookingsWorkspace
        initialView={bookingsInitialView}
        username={profile.username.trim() || "aanya"}
        creatorName={fullName}
      />
    );
  }

  const isModalOpen = step !== "landing";

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      <LandingBackdrop
        blurred={isModalOpen}
        onOpenAuth={() => setStep("auth-entry")}
      />

      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Creator sign in and onboarding"
          onClick={(e) => {
            if (e.target === e.currentTarget && step === "auth-entry") {
              setStep("landing");
            }
          }}
          className="fixed inset-0 z-20 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-white/35"
        >
          <div className="w-full flex justify-center my-auto">
            {step === "auth-entry" && (
              <AuthEntryStep
                method={authMethod}
                email={email}
                phone={phone}
                onMethodChange={setAuthMethod}
                onEmailChange={setEmail}
                onPhoneChange={setPhone}
                onContinueEmail={handleContinueEmail}
                onSendCode={handleSendCode}
                onSocialAuth={handleSocialAuth}
              />
            )}

            {step === "existing-password" && (
              <ExistingPasswordStep
                email={email}
                onBack={() => setStep("auth-entry")}
                onEditEmail={() => {
                  setAuthMethod("email");
                  setStep("auth-entry");
                }}
                onForgotPassword={() => setStep("reset-request")}
                onLoginSuccess={handleExistingLoginSuccess}
              />
            )}

            {step === "reset-request" && (
              <ResetPasswordStep
                mode="request"
                email={email}
                onBack={() => setStep("existing-password")}
                onEditEmail={() => {
                  setAuthMethod("email");
                  setStep("auth-entry");
                }}
                onSendResetLink={() => setStep("reset-sent")}
                onBackToLogin={() => setStep("existing-password")}
              />
            )}

            {step === "reset-sent" && (
              <ResetPasswordStep
                mode="sent"
                email={email}
                onBack={() => setStep("reset-request")}
                onEditEmail={() => {
                  setAuthMethod("email");
                  setStep("auth-entry");
                }}
                onSendResetLink={() => setStep("reset-sent")}
                onBackToLogin={() => setStep("existing-password")}
              />
            )}

            {step === "create-password" && (
              <CreatePasswordStep
                email={email}
                onBack={() => setStep("auth-entry")}
                onEditEmail={() => {
                  setAuthMethod("email");
                  setStep("auth-entry");
                }}
                onCreateAccount={() => setStep("profile-completion")}
              />
            )}

            {step === "otp-verify" && (
              <OtpVerificationStep
                phone={phone}
                onBack={() => {
                  setAuthMethod("phone");
                  setStep("auth-entry");
                }}
                onVerified={() => setStep("profile-completion")}
              />
            )}

            {step === "profile-completion" && (
              <ProfileCompletionStep
                profile={profile}
                photoError={photoError}
                onClearPhotoError={() => setPhotoError(null)}
                onChange={setProfile}
                onOpenCropModal={() => setStep("photo-crop")}
                onContinue={() => setStep("website-preview")}
              />
            )}

            {step === "photo-crop" && (
              <PhotoCropModal
                initialImageUrl={
                  profile.avatarUrl && profile.avatarUrl !== "/images/avatar.png"
                    ? profile.avatarUrl
                    : "/images/crop-preview.png"
                }
                initialZoom={profile.avatarZoom}
                onCancel={() => setStep("profile-completion")}
                onInvalidFile={(message) => {
                  setPhotoError(message);
                  setStep("profile-completion");
                }}
                onSave={(croppedUrl, zoom) => {
                  setPhotoError(null);
                  setProfile((prev) => ({
                    ...prev,
                    avatarUrl: croppedUrl,
                    avatarZoom: zoom,
                  }));
                  setStep("profile-completion");
                }}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
