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
    "inline-flex items-center justify-center gap-2.5 rounded-[10px] text-[14px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] focus-visible:ring-offset-2 cursor-pointer disabled:cursor-not-allowed";

  let variantStyles = "";

  if (variant === "primary") {
    variantStyles =
      isInactive || disabled
        ? "h-[46px] px-5 bg-[#E4E4E8] text-[#9A9AA3] hover:bg-[#E4E4E8]"
        : "h-[46px] px-5 bg-[#16151A] text-white hover:bg-[#27262E]";
  } else if (variant === "accent") {
    variantStyles =
      isInactive || disabled
        ? "h-[46px] px-5 bg-[#E4E4E8] text-[#9A9AA3]"
        : "h-[46px] px-5 bg-[#5B26F8] text-white hover:bg-[#4B1DE0]";
  } else if (variant === "secondary") {
    variantStyles =
      "h-[46px] px-5 bg-white text-[#16151A] border border-[#E4E4E7] hover:bg-[#F8F8FA]";
  } else if (variant === "social") {
    variantStyles =
      "h-[44px] px-4 bg-[#FAFAFA] text-[#16151A] border border-[#E4E4E7] hover:bg-[#F3F3F5]";
  } else {
    variantStyles = "px-3 py-2 text-[#52525B] hover:text-[#16151A]";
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
