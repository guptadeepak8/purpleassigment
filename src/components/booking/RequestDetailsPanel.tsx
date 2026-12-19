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
      <aside className="relative w-full max-w-[500px] bg-white h-full rounded-l-[16px] shadow-[-8px_0px_32px_0px_rgba(0,0,0,0.16)] flex flex-col">
        {/* Header */}
        <div className="p-[28px] border-b border-[#f0eeeb] flex items-start justify-between gap-3">
          <div className="flex items-start gap-4">
            <span
              aria-hidden="true"
              className="w-[52px] h-[52px] rounded-full bg-[#f5f6f9] text-[#18171d] text-[20px] font-semibold flex items-center justify-center shrink-0"
            >
              {request.initials}
            </span>
            <div>
              <h2 className="text-[19px] font-semibold text-[#18171d] leading-tight">
                {request.name}
              </h2>
              <p className="mt-0.5 text-[13px] text-[#6c6c77]">
                {request.handle} &middot; {request.fanSince}
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                <span className="rounded-full bg-[#f5f6f9] px-[10px] py-[4px] text-[11px] font-medium text-[#353241]">
                  {request.badge}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#fff4e5] px-[10px] py-[4px] text-[11px] font-medium text-[#b06810]">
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
            className="p-1.5 text-[#6c6c77] hover:text-[#18171d] hover:bg-[#f5f6f9] rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#592eff] cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-[28px] py-[20px] space-y-[20px]">
          <div className="flex items-start gap-3">
            <span className="w-[32px] h-[32px] rounded-[8px] bg-[#f5f6f9] flex items-center justify-center shrink-0">
              {request.callType === "Video" ? (
                <Video
                  className="w-4 h-4 text-[#5f5f69]"
                  aria-hidden="true"
                />
              ) : (
                <Phone
                  className="w-4 h-4 text-[#5f5f69]"
                  aria-hidden="true"
                />
              )}
            </span>
            <div>
              <p className="text-[12px] text-[#6c6c77]">Call</p>
              <p className="text-[14px] font-semibold text-[#18171d] mt-0.5">
                {request.callType} call &middot; {request.duration}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="w-[32px] h-[32px] rounded-[8px] bg-[#f5f6f9] flex items-center justify-center shrink-0">
              <CalendarDays
                className="w-4 h-4 text-[#5f5f69]"
                aria-hidden="true"
              />
            </span>
            <div>
              <p className="text-[12px] text-[#6c6c77]">When</p>
              <p className="text-[14px] font-semibold text-[#18171d] mt-0.5">
                {request.fullDateLabel}
              </p>
              {request.slotConflictNote && (
                <p className="mt-1 text-[12px] text-[#6c6c77]">
                  {request.slotConflictNote}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="w-[32px] h-[32px] rounded-[8px] bg-[#f5f6f9] flex items-center justify-center shrink-0">
              <CreditCard
                className="w-4 h-4 text-[#5f5f69]"
                aria-hidden="true"
              />
            </span>
            <div>
              <p className="text-[12px] text-[#6c6c77]">Payment</p>
              <p className="text-[14px] font-semibold text-[#18171d] mt-0.5">
                {request.price} paid
              </p>
              <p className="mt-1 text-[12px] text-[#6c6c77] leading-relaxed">
                Held safely until you accept. Refunded to {firstName}{" "}
                automatically if you decline.
              </p>
            </div>
          </div>

          <div className="rounded-[12px] bg-[#f5f6f9] px-[16px] py-[14px]">
            <p className="text-[12px] font-medium text-[#6c6c77]">
              Message from {firstName}
            </p>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#353241]">
              &ldquo;{request.message}&rdquo;
            </p>
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="px-[28px] py-[18px] border-t border-[#f0eeeb] flex items-center justify-end gap-2.5 bg-white">
          <button
            type="button"
            onClick={() => onDecline(request)}
            className="px-[18px] py-[11px] rounded-[10px] border border-[#d94848] bg-white text-[14px] font-semibold text-[#d94848] hover:bg-[#fef2f2] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d94848] cursor-pointer"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => onAccept(request)}
            className="px-[18px] py-[11px] rounded-[10px] bg-[#18171d] text-[14px] font-semibold text-white hover:bg-[#2a2932] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#592eff] cursor-pointer"
          >
            Accept
          </button>
        </div>
      </aside>
    </DialogOverlay>
  );
}
