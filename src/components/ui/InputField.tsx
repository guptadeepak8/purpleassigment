"use client";

import React, { useId, useState } from "react";
import { AlertTriangle, Eye, EyeOff } from "lucide-react";

export interface InputFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  labelAction?: React.ReactNode;
  helperText?: string;
  error?: string | null;
  showPasswordToggle?: boolean;
}

export function InputField({
  label,
  labelAction,
  helperText,
  error,
  showPasswordToggle = false,
  type = "text",
  id,
  className = "",
  ...props
}: InputFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  const helperId = `${inputId}-helper`;
  const [showPassword, setShowPassword] = useState(false);

  const resolvedType =
    showPasswordToggle && type === "password"
      ? showPassword
        ? "text"
        : "password"
      : type;

  const describedBy = [
    error ? errorId : null,
    helperText ? helperId : null,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="w-full">
      {(label || labelAction) && (
        <div className="flex items-center justify-between mb-2">
          {label ? (
            <label
              htmlFor={inputId}
              className="text-[13.5px] font-medium text-[#16151A]"
            >
              {label}
            </label>
          ) : (
            <span />
          )}
          {labelAction}
        </div>
      )}

      <div className="relative">
        <input
          id={inputId}
          type={resolvedType}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={describedBy || undefined}
          className={`w-full h-[48px] rounded-[10px] border bg-white px-3.5 text-[14.5px] text-[#16151A] placeholder:text-[#71717A] transition-colors focus:outline-none focus:ring-2 focus:ring-[#16151A]/15 ${
            error
              ? "border-[#DC2626] focus:border-[#DC2626]"
              : "border-[#D4D4D8] focus:border-[#16151A]"
          } ${showPasswordToggle ? "pr-11" : ""} ${className}`}
          {...props}
        />

        {showPasswordToggle && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#52525B] hover:text-[#16151A] rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8]"
          >
            {showPassword ? <EyeOff className="w-[18px] h-[18px]" /> : <Eye className="w-[18px] h-[18px]" />}
          </button>
        )}
      </div>

      {helperText && !error && (
        <p id={helperId} className="mt-2 text-[11.5px] text-[#71717A] leading-snug">
          {helperText}
        </p>
      )}

      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-2 flex items-center gap-1.5 text-[12px] text-[#DC2626]"
        >
          <AlertTriangle
            className="w-3.5 h-3.5 shrink-0 text-[#52525B]"
            strokeWidth={1.8}
            aria-hidden="true"
          />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
