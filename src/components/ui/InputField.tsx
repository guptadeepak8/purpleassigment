"use client";

import React, { useId, useState } from "react";
import { AlertTriangle, Eye, EyeOff } from "lucide-react";

export interface InputFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  labelClassName?: string;
  labelAction?: React.ReactNode;
  helperText?: string;
  error?: string | null;
  showPasswordToggle?: boolean;
}

export function InputField({
  label,
  labelClassName,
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
              className={
                labelClassName ??
                "text-base leading-6 font-semibold text-[#353241]"
              }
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
          className={`w-full h-14 rounded-lg border bg-white px-4 text-base leading-6 text-[#353241] placeholder:text-[#6c6c77] transition-colors focus:outline-none focus:ring-2 focus:ring-[#18171d]/12 ${
            error
              ? "border-[#d94848] focus:border-[#d94848]"
              : "border-[#e2e0e6] focus:border-[#18171d]"
          } ${showPasswordToggle ? "pr-12" : ""} ${className}`}
          {...props}
        />

        {showPasswordToggle && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-[#5f5f69] hover:text-[#18171d] rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#592eff] cursor-pointer"
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        )}
      </div>

      {helperText && !error && (
        <p id={helperId} className="mt-2 text-xs leading-[18px] text-[#6c6c77]">
          {helperText}
        </p>
      )}

      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-2 flex items-center gap-1.5 text-xs text-[#d94848]"
        >
          <AlertTriangle
            className="w-3.5 h-3.5 shrink-0 text-[#5f5f69]"
            strokeWidth={1.8}
            aria-hidden="true"
          />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
