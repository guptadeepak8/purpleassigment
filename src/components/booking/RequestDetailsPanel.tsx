"use client";

import React from "react";
import { CalendarDays, Clock, CreditCard, Phone, Video, X } from "lucide-react";
import { CallRequest } from "@/types/booking";
import { DialogOverlay } from "@/components/ui/DialogOverlay";

interface RequestDetailsPanelProps {
  request: CallRequest | null;
  onClose: () => void;
  onDecline: (request: CallRequest) => void;
  onAccept: (request: CallRequest) => void;
}

export function RequestDetailsPanel({
  request,
  onClose,
  onDecline,
  onAccept,
}: RequestDetailsPanelProps) {
  if (!request) return null;

  const firstName = request.name.split(" ")[0];

  return (
    <DialogOverlay
      open={Boolean(request)}
      variant="drawer"
      ariaLabel={`${request.name} booking request details`}
      onClose={onClose}
    >
      <aside className="relative w-full max-w-[420px] bg-white h-full shadow-[0_20px_60px_rgba(0,0,0,0.18)] flex flex-col">
        {/* Header */}
        <div className="px-6 pt-6 pb-5 border-b border-[#EFEFF2] flex items-start justify-between gap-3">
          <div className="flex items-start gap-3.5">
            <span
              aria-hidden="true"
              className="w-11 h-11 rounded-full bg-[#F2F2F4] text-[#16151A] text-[15px] font-semibold flex items-center justify-center shrink-0"
            >
              {request.initials}
            </span>
            <div>
              <h2 className="text-[17px] font-bold text-[#16151A] leading-tight">
                {request.name}
              </h2>
              <p className="mt-0.5 text-[12.5px] text-[#71717A]">
                {request.handle} &middot; {request.fanSince}
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                <span className="rounded-full bg-[#F4F4F5] px-2.5 py-0.5 text-[11px] font-medium text-[#3F3F46]">
                  {request.badge}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF4E6] px-2.5 py-0.5 text-[11px] font-medium text-[#B45309]">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  {request.respondIn}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close details panel"
            className="p-1.5 text-[#71717A] hover:text-[#16151A] hover:bg-[#F4F4F5] rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          <div className="flex items-start gap-3">
            {request.callType === "Video" ? (
              <Video
                className="w-4 h-4 text-[#71717A] mt-0.5 shrink-0"
                aria-hidden="true"
              />
            ) : (
              <Phone
                className="w-4 h-4 text-[#71717A] mt-0.5 shrink-0"
                aria-hidden="true"
              />
            )}
            <div>
              <p className="text-[11.5px] text-[#71717A]">Call</p>
              <p className="text-[13.5px] font-semibold text-[#16151A] mt-0.5">
                {request.callType} call &middot; {request.duration}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CalendarDays
              className="w-4 h-4 text-[#71717A] mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <div>
              <p className="text-[11.5px] text-[#71717A]">When</p>
              <p className="text-[13.5px] font-semibold text-[#16151A] mt-0.5">
                {request.fullDateLabel}
              </p>
              {request.slotConflictNote && (
                <p className="mt-1 text-[12px] text-[#71717A]">
                  {request.slotConflictNote}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CreditCard
              className="w-4 h-4 text-[#71717A] mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <div>
              <p className="text-[11.5px] text-[#71717A]">Payment</p>
              <p className="text-[13.5px] font-semibold text-[#16151A] mt-0.5">
                {request.price} paid
              </p>
              <p className="mt-1 text-[12px] text-[#71717A] leading-relaxed">
                Held safely until you accept. Refunded to {firstName}{" "}
                automatically if you decline.
              </p>
            </div>
          </div>

          <div className="rounded-[12px] bg-[#F5F5F7] p-4">
            <p className="text-[11.5px] font-medium text-[#71717A]">
              Message from {firstName}
            </p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-[#27272A]">
              &ldquo;{request.message}&rdquo;
            </p>
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="px-6 py-4 border-t border-[#EFEFF2] flex items-center justify-end gap-2.5 bg-white">
          <button
            type="button"
            onClick={() => onDecline(request)}
            className="h-[40px] px-4 rounded-[10px] border border-[#E5B8B8] bg-white text-[13.5px] font-medium text-[#DC2626] hover:bg-[#FEF2F2] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] cursor-pointer"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => onAccept(request)}
            className="h-[40px] px-5 rounded-[10px] bg-[#16151A] text-[13.5px] font-medium text-white hover:bg-[#27262E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] cursor-pointer"
          >
            Accept
          </button>
        </div>
      </aside>
    </DialogOverlay>
  );
}
