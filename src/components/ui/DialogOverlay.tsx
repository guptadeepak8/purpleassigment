"use client";

import React, { useRef } from "react";
import { useDialogA11y } from "@/hooks/useDialogA11y";

interface DialogOverlayProps {
  open: boolean;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  onClose?: () => void;
  closeOnBackdropClick?: boolean;
  variant?: "modal" | "drawer" | "auth";
  children: React.ReactNode;
}

export function DialogOverlay({
  open,
  ariaLabel,
  ariaLabelledBy,
  onClose,
  closeOnBackdropClick = true,
  variant = "modal",
  children,
}: DialogOverlayProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useDialogA11y({
    open,
    containerRef,
    onClose,
  });

  if (!open) return null;

  const wrapperClass =
    variant === "drawer"
      ? "fixed inset-0 z-40 flex justify-end bg-[#18171d]/22"
      : variant === "auth"
        ? "fixed inset-0 z-20 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-white/50 backdrop-blur-[9.3px]"
        : "fixed inset-0 z-50 flex items-center justify-center bg-[#18171d]/30 p-4 overflow-y-auto";

  return (
    <div
      ref={containerRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      onClick={(e) => {
        if (closeOnBackdropClick && onClose && e.target === e.currentTarget) {
          onClose();
        }
      }}
      className={`${wrapperClass} focus:outline-none`}
    >
      {children}
    </div>
  );
}
