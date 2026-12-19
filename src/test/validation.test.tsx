import React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AuthEntryStep } from "@/components/auth/AuthEntryStep";
import { CreatePasswordStep } from "@/components/auth/CreatePasswordStep";
import { OtpVerificationStep } from "@/components/auth/OtpVerificationStep";
import { ProfileCompletionStep } from "@/components/onboarding/ProfileCompletionStep";
import { PhotoCropModal } from "@/components/onboarding/PhotoCropModal";
import { CreatorFlowApp } from "@/components/CreatorFlowApp";
import { AuthProvider } from "@/context/AuthContext";
import { BookingProvider } from "@/context/BookingContext";
import {
  clearDemoSession,
  DEMO_JWT_STORAGE_KEY,
} from "@/lib/mockSession";
import { validateAvatarFile } from "@/lib/validation";

describe("Form validation", () => {
  it("validates required and malformed email on sign-in entry", async () => {
    const user = userEvent.setup();
    const onContinueEmail = vi.fn();

    function Wrapper() {
      const [email, setEmail] = React.useState("");
      return (
        <AuthEntryStep
          method="email"
          email={email}
          phone=""
          onMethodChange={vi.fn()}
          onEmailChange={setEmail}
          onPhoneChange={vi.fn()}
          onContinueEmail={onContinueEmail}
          onSendCode={vi.fn()}
          onSocialAuth={vi.fn()}
        />
      );
    }

    render(<Wrapper />);

    await user.click(
      screen.getByRole("button", { name: /continue with email/i })
    );
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Please enter a valid email address."
    );
    expect(onContinueEmail).not.toHaveBeenCalled();

    await user.type(screen.getByLabelText(/email/i), "not-an-email");
    await user.click(
      screen.getByRole("button", { name: /continue with email/i })
    );
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Please enter a valid email address."
    );
    expect(onContinueEmail).not.toHaveBeenCalled();
  });

  it("validates required mobile number when phone mode is active", async () => {
    const user = userEvent.setup();
    const onSendCode = vi.fn();

    function Wrapper() {
      const [phone, setPhone] = React.useState("");
      return (
        <AuthEntryStep
          method="phone"
          email=""
          phone={phone}
          onMethodChange={vi.fn()}
          onEmailChange={vi.fn()}
          onPhoneChange={setPhone}
          onContinueEmail={vi.fn()}
          onSendCode={onSendCode}
          onSocialAuth={vi.fn()}
        />
      );
    }

    render(<Wrapper />);

    await user.click(screen.getByRole("button", { name: /send code/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Mobile number is required."
    );

    await user.type(screen.getByLabelText(/mobile number/i), "+91 98765 43210");
    await user.click(screen.getByRole("button", { name: /send code/i }));
    expect(onSendCode).toHaveBeenCalledWith("+91 98765 43210");
  });

  it("enforces new password requirements on account creation", async () => {
    const user = userEvent.setup();
    const onCreateAccount = vi.fn();

    render(
      <CreatePasswordStep
        email="new.creator@example.com"
        onBack={vi.fn()}
        onEditEmail={vi.fn()}
        onCreateAccount={onCreateAccount}
      />
    );

    await user.type(screen.getByLabelText(/create a password/i), "weak123");
    await user.click(screen.getByRole("button", { name: /create account/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Password must be 8+ characters and include a letter, a number, and a symbol."
    );
    expect(onCreateAccount).not.toHaveBeenCalled();

    await user.clear(screen.getByLabelText(/create a password/i));
    await user.type(screen.getByLabelText(/create a password/i), "Strong#123");
    await user.click(screen.getByRole("button", { name: /create account/i }));
    expect(onCreateAccount).toHaveBeenCalledTimes(1);
  });

  it("requires a full 6-digit code on OTP verification", async () => {
    const user = userEvent.setup();
    const onVerified = vi.fn();

    render(
      <OtpVerificationStep
        phone="+91 98765 43210"
        onBack={vi.fn()}
        onVerified={onVerified}
      />
    );

    await user.click(screen.getByRole("button", { name: /^verify$/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Enter the 6-digit verification code."
    );
    expect(onVerified).not.toHaveBeenCalled();

    for (let i = 0; i < 6; i++) {
      await user.type(screen.getByLabelText(`Digit ${i + 1} of 6`), "0");
    }
    await user.click(screen.getByRole("button", { name: /^verify$/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(
      "That code didn't match. Try again."
    );
    expect(screen.getByLabelText("Digit 1 of 6")).toHaveAttribute(
      "aria-invalid",
      "true"
    );
    expect(onVerified).not.toHaveBeenCalled();

    // Supports keyboard ArrowLeft / ArrowRight navigation across OTP inputs
    const secondDigit = screen.getByLabelText("Digit 2 of 6");
    secondDigit.focus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByLabelText("Digit 3 of 6")).toHaveFocus();
    await user.keyboard("{ArrowLeft}");
    expect(secondDigit).toHaveFocus();

    const digits = ["4", "8", "2", "9", "1", "6"];
    for (let i = 0; i < digits.length; i++) {
      const input = screen.getByLabelText(`Digit ${i + 1} of 6`);
      await user.clear(input);
      await user.type(input, digits[i]);
    }

    await user.click(screen.getByRole("button", { name: /^verify$/i }));
    expect(onVerified).toHaveBeenCalledTimes(1);
  });

  it("requires profile photo, first name, last name, and available username on profile completion", async () => {
    const user = userEvent.setup();
    const onContinue = vi.fn();

    function Wrapper() {
      const [profile, setProfile] = React.useState({
        firstName: "",
        lastName: "",
        username: "",
        avatarUrl: null as string | null,
        avatarZoom: 1,
      });

      return (
        <ProfileCompletionStep
          profile={profile}
          onChange={setProfile}
          onOpenCropModal={() =>
            setProfile((prev) => ({ ...prev, avatarUrl: "/images/avatar.png" }))
          }
          onContinue={onContinue}
        />
      );
    }

    render(<Wrapper />);

    await user.click(screen.getByRole("button", { name: /continue/i }));
    expect(screen.getByText("A profile photo is required")).toBeInTheDocument();
    expect(screen.getByText("First name is required.")).toBeInTheDocument();
    expect(screen.getByText("Last name is required.")).toBeInTheDocument();
    expect(screen.getByText("Username is required.")).toBeInTheDocument();
    expect(onContinue).not.toHaveBeenCalled();

    // Add photo and test taken username + suggestion chips
    await user.click(
      screen.getByRole("button", { name: /upload profile photo/i })
    );
    await user.type(screen.getByLabelText(/first name/i), "Aanya");
    await user.type(screen.getByLabelText(/last name/i), "Kapoor");
    await user.type(screen.getByLabelText(/username/i), "aanya");
    await user.click(screen.getByRole("button", { name: /continue/i }));

    expect(
      screen.getByText("This username is already taken.")
    ).toBeInTheDocument();
    expect(onContinue).not.toHaveBeenCalled();

    await user.click(screen.getByRole("button", { name: "aanya.kapoor" }));
    expect(screen.getByText("creators.app/aanya.kapoor")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /continue/i }));
    expect(onContinue).toHaveBeenCalledTimes(1);
  });

  it("validates avatar file size/type and renders crop upload-failed fallback", async () => {
    const user = userEvent.setup();

    expect(
      validateAvatarFile({ type: "image/png", size: 6 * 1024 * 1024 })
    ).toBe("This file is too large. Please use a PNG or JPG under 5MB.");
    expect(
      validateAvatarFile({ type: "application/pdf", size: 1024 })
    ).toBe("This file is too large. Please use a PNG or JPG under 5MB.");
    expect(
      validateAvatarFile({ type: "image/jpeg", size: 1024 * 1024 })
    ).toBeNull();

    render(
      <PhotoCropModal
        initialImageUrl="/images/crop-preview.png"
        initialUploadFailed
        onCancel={vi.fn()}
        onSave={vi.fn()}
      />
    );

    expect(
      screen.getByRole("heading", { name: /upload failed/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/check your connection and try again/i)
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /try again/i }));
    expect(
      screen.getByRole("heading", { name: /crop your photo/i })
    ).toBeInTheDocument();
  });

  it("starts on the landing page, pre-fills demo email, supports new-account switch, and persists mock JWT", async () => {
    clearDemoSession();
    const user = userEvent.setup();
    render(
      <AuthProvider>
        <BookingProvider>
          <CreatorFlowApp />
        </BookingProvider>
      </AuthProvider>
    );

    expect(
      screen.getByRole("heading", { name: /lo-fi dummy headline goes here/i })
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /^sign in$/i }));

    // Pre-filled with existing demo email
    expect(screen.getByLabelText(/email/i)).toHaveValue("aanya@example.com");

    await user.click(
      screen.getByRole("button", { name: /continue with email/i })
    );
    expect(
      screen.getByRole("heading", { name: /enter your password/i })
    ).toBeInTheDocument();

    // Switch to new-account email using the one-click demo helper
    await user.click(screen.getByRole("button", { name: /edit/i }));
    await user.click(
      screen.getByRole("button", { name: /new\.creator@example\.com/i })
    );
    await user.click(
      screen.getByRole("button", { name: /continue with email/i })
    );
    expect(
      screen.getByRole("heading", { name: /create a password/i })
    ).toBeInTheDocument();

    // Go back and complete existing login to verify mock JWT is persisted
    await user.click(screen.getByRole("button", { name: /edit/i }));
    await user.clear(screen.getByLabelText(/email/i));
    await user.type(screen.getByLabelText(/email/i), "aanya@example.com");
    await user.click(
      screen.getByRole("button", { name: /continue with email/i })
    );
    expect(screen.getByLabelText(/^password$/i)).toHaveValue("demo1234");
    await user.click(screen.getByRole("button", { name: /^log in$/i }));

    expect(window.localStorage.getItem(DEMO_JWT_STORAGE_KEY)).toMatch(
      /^[^.]+\.[^.]+\.demo-local-only$/
    );
    clearDemoSession();
  });
});
