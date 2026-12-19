import React from "react";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "accent" | "secondary" | "social" | "ghost";
  fullWidth?: boolean;
  isInactive?: boolean;
}

export function Button({
  variant = "primary",
  fullWidth = false,
  isInactive = false,
  className = "",
  disabled,
  children,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2.5 rounded-lg text-base leading-6 font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#592eff] focus-visible:ring-offset-2 cursor-pointer disabled:cursor-not-allowed";

  let variantStyles = "";

  if (variant === "primary") {
    variantStyles =
      isInactive || disabled
        ? "h-12 px-6 py-2 bg-[#eceae7] text-[#a09fa8] hover:bg-[#eceae7]"
        : "h-12 px-6 py-2 bg-[#18171d] text-white hover:bg-[#2a2932]";
  } else if (variant === "accent") {
    variantStyles =
      isInactive || disabled
        ? "h-12 px-6 py-2 bg-[#eceae7] text-[#a09fa8] font-medium"
        : "h-12 px-6 py-2 bg-[#592eff] text-white font-medium hover:bg-[#4922e0]";
  } else if (variant === "secondary") {
    variantStyles =
      "h-12 px-6 py-2 bg-[#fafaf8] text-[#353241] border border-[#e2e0e6] hover:bg-[#f1f0ec]";
  } else if (variant === "social") {
    variantStyles =
      "h-11 rounded-xl px-6 py-2 bg-[#fafaf8] text-[#353241] border border-[#e2e0e6] hover:bg-[#f1f0ec]";
  } else {
    variantStyles = "px-3 py-2 font-medium text-[#5f5f69] hover:text-[#18171d]";
  }

  return (
    <button
      disabled={disabled}
      className={`${baseStyles} ${variantStyles} ${fullWidth ? "w-full" : ""} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
