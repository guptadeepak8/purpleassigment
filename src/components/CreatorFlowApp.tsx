"use client";

import React, { useEffect, useRef, useState } from "react";
import { LandingBackdrop } from "@/components/LandingBackdrop";
import { DialogOverlay } from "@/components/ui/DialogOverlay";
import { AuthEntryStep } from "@/components/auth/AuthEntryStep";
import { ExistingPasswordStep } from "@/components/auth/ExistingPasswordStep";
import { ResetPasswordStep } from "@/components/auth/ResetPasswordStep";
import { CreatePasswordStep } from "@/components/auth/CreatePasswordStep";
import { OtpVerificationStep } from "@/components/auth/OtpVerificationStep";
import { ProfileCompletionStep } from "@/components/onboarding/ProfileCompletionStep";
import { PhotoCropModal } from "@/components/onboarding/PhotoCropModal";
import { WebsitePreviewStep } from "@/components/preview/WebsitePreviewStep";
import { BookingsWorkspace } from "@/components/booking/BookingsWorkspace";
import {
  DEFAULT_EXISTING_PROFILE,
  EMPTY_CREATOR_PROFILE,
} from "@/data/mockData";
import { useOptionalAppContext } from "@/context/AppContext";
import { isExistingAccount } from "@/lib/validation";
import { AuthMethod, CreatorProfile, FlowStep } from "@/types/creator";
import { BookingsSubView } from "@/types/booking";

export type { FlowStep };

const DEFAULT_PREFILLED_EMAIL = "aanya@example.com";

interface CreatorFlowAppProps {
  initialStep?: FlowStep;
}

export function CreatorFlowApp({
  initialStep = "landing",
}: CreatorFlowAppProps = {}) {
  const appCtx = useOptionalAppContext();

  const [step, setStep] = useState<FlowStep>(initialStep);
  const [authMethod, setAuthMethod] = useState<AuthMethod>("email");
  const [email, setEmail] = useState(DEFAULT_PREFILLED_EMAIL);
  const [phone, setPhone] = useState("");
  const [localProfile, setLocalProfile] = useState<CreatorProfile>(
    EMPTY_CREATOR_PROFILE
  );
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [bookingsInitialView, setBookingsInitialView] =
    useState<BookingsSubView>("calls");

  const didAutoRestoreRef = useRef(false);

  const profile = appCtx ? appCtx.profile : localProfile;
  const setProfile = appCtx ? appCtx.setProfile : setLocalProfile;

  // If a persisted mock JWT session exists in localStorage, skip login automatically
  useEffect(() => {
    if (
      !didAutoRestoreRef.current &&
      appCtx?.hydrated &&
      appCtx.isAuthenticated &&
      initialStep === "landing"
    ) {
      didAutoRestoreRef.current = true;
      setBookingsInitialView("calls");
      setStep("bookings");
    }
  }, [appCtx?.hydrated, appCtx?.isAuthenticated, initialStep]);

  const goToAuthEntry = (method?: AuthMethod) => {
    if (method) setAuthMethod(method);
    setStep("auth-entry");
  };

  const handleContinueEmail = (submittedEmail: string) => {
    setEmail(submittedEmail);
    setStep(
      isExistingAccount(submittedEmail) ? "existing-password" : "create-password"
    );
  };

  const handleSendCode = (submittedPhone: string) => {
    setPhone(submittedPhone);
    setStep("otp-verify");
  };

  const handleSocialAuth = (provider: "Google" | "Apple") => {
    setEmail(
      provider === "Google"
        ? "creator.google@example.com"
        : "creator.apple@example.com"
    );
    setProfile(EMPTY_CREATOR_PROFILE);
    setStep("profile-completion");
  };

  const handleExistingLoginSuccess = () => {
    setProfile(DEFAULT_EXISTING_PROFILE);
    appCtx?.signInDemo({
      email: email || DEFAULT_PREFILLED_EMAIL,
      profile: DEFAULT_EXISTING_PROFILE,
    });
    setStep("website-preview");
  };

  const handleProfileCompleted = () => {
    appCtx?.signInDemo({
      email: email || `${profile.username || "creator"}@example.com`,
      profile,
    });
    setStep("website-preview");
  };

  const handleStartOver = () => {
    appCtx?.signOutDemo();
    setEmail(DEFAULT_PREFILLED_EMAIL);
    setPhone("");
    setAuthMethod("email");
    setProfile(EMPTY_CREATOR_PROFILE);
    setPhotoError(null);
    setStep("auth-entry");
  };

  const handleSignOut = () => {
    appCtx?.signOutDemo();
    setEmail(DEFAULT_PREFILLED_EMAIL);
    setPhone("");
    setAuthMethod("email");
    setProfile(EMPTY_CREATOR_PROFILE);
    setPhotoError(null);
    setStep("landing");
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
        creatorEmail={appCtx?.sessionEmail || email || undefined}
        onSignOut={handleSignOut}
      />
    );
  }

  const isModalOpen = step !== "landing";

  const renderModalStep = () => {
    switch (step) {
      case "auth-entry":
        return (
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
            showDemoHints
          />
        );
      case "existing-password":
        return (
          <ExistingPasswordStep
            email={email}
            onBack={() => goToAuthEntry()}
            onEditEmail={() => goToAuthEntry("email")}
            onForgotPassword={() => setStep("reset-request")}
            onLoginSuccess={handleExistingLoginSuccess}
          />
        );
      case "reset-request":
      case "reset-sent":
        return (
          <ResetPasswordStep
            mode={step === "reset-request" ? "request" : "sent"}
            email={email}
            onBack={() =>
              setStep(
                step === "reset-request" ? "existing-password" : "reset-request"
              )
            }
            onEditEmail={() => goToAuthEntry("email")}
            onSendResetLink={() => setStep("reset-sent")}
            onBackToLogin={() => setStep("existing-password")}
          />
        );
      case "create-password":
        return (
          <CreatePasswordStep
            email={email}
            onBack={() => goToAuthEntry()}
            onEditEmail={() => goToAuthEntry("email")}
            onCreateAccount={() => setStep("profile-completion")}
          />
        );
      case "otp-verify":
        return (
          <OtpVerificationStep
            phone={phone}
            onBack={() => goToAuthEntry("phone")}
            onVerified={() => setStep("profile-completion")}
          />
        );
      case "profile-completion":
        return (
          <ProfileCompletionStep
            profile={profile}
            photoError={photoError}
            onClearPhotoError={() => setPhotoError(null)}
            onChange={setProfile}
            onOpenCropModal={() => setStep("photo-crop")}
            onContinue={handleProfileCompleted}
          />
        );
      case "photo-crop":
        return (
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
        );
      default:
        return null;
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      <LandingBackdrop
        blurred={isModalOpen}
        onOpenAuth={() => goToAuthEntry()}
      />

      <DialogOverlay
        open={isModalOpen}
        variant="auth"
        ariaLabel="Creator sign in and onboarding"
        closeOnBackdropClick={step === "auth-entry"}
        onClose={step === "auth-entry" ? () => setStep("landing") : undefined}
      >
        <div className="w-full flex justify-center my-auto">
          {renderModalStep()}
        </div>
      </DialogOverlay>
    </div>
  );
}
