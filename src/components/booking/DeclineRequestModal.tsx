"use client";

import React, { useId, useState } from "react";
import { CreditCard, X } from "lucide-react";
import { DECLINE_REASONS } from "@/data/bookingData";
import { CallRequest } from "@/types/booking";
import { DialogOverlay } from "@/components/ui/DialogOverlay";

interface DeclineRequestModalProps {
  request: CallRequest | null;
  onCancel: () => void;
  onConfirmDecline: (
    request: CallRequest,
    payload: { reason: string; note: string; sendBookingLink: boolean }
  ) => void;
}

export function DeclineRequestModal({
  request,
  onCancel,
  onConfirmDecline,
}: DeclineRequestModalProps) {
  const [reason, setReason] = useState(DECLINE_REASONS[0]);
  const [note, setNote] = useState("");
  const [sendBookingLink, setSendBookingLink] = useState(true);
  const titleId = useId();

  if (!request) return null;

  const firstName = request.name.split(" ")[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirmDecline(request, {
      reason,
      note: note.trim(),
      sendBookingLink,
    });
  };

  return (
    <DialogOverlay
      open={Boolean(request)}
      ariaLabelledBy={titleId}
      onClose={onCancel}
    >
      <div className="w-full max-w-[500px] rounded-[20px] bg-white p-6 shadow-[0_24px_64px_rgba(0,0,0,0.2)] my-auto">
        <div className="flex items-start justify-between gap-3 mb-5">
          <div>
            <h2
              id={titleId}
              className="text-[19px] font-bold tracking-[-0.015em] text-[#16151A]"
            >
              Decline {firstName}&apos;s request?
            </h2>
            <p className="mt-1 text-[12.5px] text-[#71717A]">
              {request.dateLabel
                .replace(" – 4:30 PM", "")
                .replace(" – 11:15 AM", "")}{" "}
              &middot; {request.callType} &middot; {request.duration} &middot;{" "}
              {request.price}
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close modal"
            className="p-1 text-[#71717A] hover:text-[#16151A] rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <p className="text-[13px] font-semibold text-[#16151A] mb-2.5">
              Reason
            </p>
            <div
              className="flex flex-wrap gap-2"
              role="radiogroup"
              aria-label="Decline reason"
            >
              {DECLINE_REASONS.map((option) => {
                const selected = reason === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setReason(option)}
                    className={`rounded-full px-[12px] py-[7px] text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#592eff] cursor-pointer ${
                      selected
                        ? "bg-[#18171d] text-white"
                        : "bg-white border border-[#e2e0e6] text-[#353241] hover:bg-[#f5f6f9]"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="decline-note"
              className="block text-[13px] font-semibold text-[#16151A]"
            >
              Message for {firstName}{" "}
              <span className="font-normal text-[#71717A]">(optional)</span>
            </label>
            <p className="mt-0.5 text-[12px] text-[#71717A] mb-2">
              {firstName} will see this. A short note on why helps.
            </p>
            <div className="relative">
              <textarea
                id="decline-note"
                rows={3}
                maxLength={300}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={`e.g. "So sorry ${firstName}, I'm travelling that day — would love to chat another time!"`}
                className="w-full rounded-[10px] border-[1.5px] border-[#18171d] px-[14px] pt-[12px] pb-[10px] text-[13.5px] text-[#18171d] placeholder:text-[#8a8a96] focus:outline-none focus:ring-2 focus:ring-[#18171d]/12 resize-none"
              />
              <span
                aria-live="polite"
                className="absolute bottom-2.5 right-3 text-[11px] text-[#9CA3AF]"
              >
                {note.length} / 300
              </span>
            </div>
          </div>

          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={sendBookingLink}
              onChange={(e) => setSendBookingLink(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-[#D4D4D8] accent-[#16151A] cursor-pointer"
            />
            <span>
              <span className="block text-[13px] font-medium text-[#16151A]">
                Send my booking link so {firstName} can pick another time
              </span>
              <span className="block text-[11.5px] text-[#71717A] mt-0.5">
                They&apos;ll see your open times for the next 30 days.
              </span>
            </span>
          </label>

          <div className="flex items-center gap-2 rounded-[10px] bg-[#f5f6f9] px-[12px] py-[10px] text-[12px] text-[#353241]">
            <CreditCard
              className="w-3.5 h-3.5 shrink-0 text-[#6c6c77]"
              aria-hidden="true"
            />
            <span>
              {firstName} gets her {request.price} back automatically. The slot
              opens up for others.
            </span>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-1">
            <button
              type="button"
              onClick={onCancel}
              className="px-[18px] py-[11px] rounded-[10px] border border-[#e2e0e6] bg-white text-[14px] font-semibold text-[#18171d] hover:bg-[#f5f6f9] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#592eff] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-[18px] py-[11px] rounded-[10px] bg-[#d94848] text-[14px] font-semibold text-white hover:bg-[#c53b3b] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d94848] cursor-pointer"
            >
              Decline request
            </button>
          </div>
        </form>
      </div>
    </DialogOverlay>
  );
}
