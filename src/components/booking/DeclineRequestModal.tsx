"use client";

import React, { useState } from "react";
import { CreditCard, X } from "lucide-react";
import { CallRequest, DECLINE_REASONS } from "@/data/bookingData";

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
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Decline ${firstName}'s request`}
    >
      <div className="w-full max-w-[500px] rounded-[20px] bg-white p-6 shadow-[0_24px_64px_rgba(0,0,0,0.2)]">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-5">
          <div>
            <h2 className="text-[19px] font-bold tracking-[-0.015em] text-[#16151A]">
              Decline {firstName}&apos;s request?
            </h2>
            <p className="mt-1 text-[12.5px] text-[#71717A]">
              {request.dateLabel.replace(" – 4:30 PM", "").replace(" – 11:15 AM", "")} &middot;{" "}
              {request.callType} &middot; {request.duration} &middot;{" "}
              {request.price}
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close modal"
            className="p-1 text-[#71717A] hover:text-[#16151A] rounded-md cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Reason Pills */}
          <div>
            <p className="text-[13px] font-semibold text-[#16151A] mb-2.5">
              Reason
            </p>
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Decline reason">
              {DECLINE_REASONS.map((option) => {
                const selected = reason === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setReason(option)}
                    className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors cursor-pointer ${
                      selected
                        ? "bg-[#16151A] text-white"
                        : "bg-white border border-[#E4E4E7] text-[#3F3F46] hover:bg-[#F4F4F5]"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Optional Note */}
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
                className="w-full rounded-[10px] border border-[#16151A] px-3.5 py-2.5 text-[13px] text-[#16151A] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#16151A]/15 resize-none"
              />
              <span className="absolute bottom-2.5 right-3 text-[11px] text-[#9CA3AF]">
                {note.length} / 300
              </span>
            </div>
          </div>

          {/* Booking link checkbox */}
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

          {/* Refund info strip */}
          <div className="flex items-center gap-2 rounded-[10px] bg-[#F5F5F7] px-3.5 py-2.5 text-[12px] text-[#52525B]">
            <CreditCard className="w-3.5 h-3.5 shrink-0 text-[#71717A]" />
            <span>
              {firstName} gets her {request.price} back automatically. The slot
              opens up for others.
            </span>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2.5 pt-1">
            <button
              type="button"
              onClick={onCancel}
              className="h-[40px] px-4 rounded-[10px] border border-[#E4E4E7] bg-white text-[13.5px] font-medium text-[#16151A] hover:bg-[#F8F8FA] transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-[40px] px-5 rounded-[10px] bg-[#DC4C4C] text-[13.5px] font-medium text-white hover:bg-[#C63B3B] transition-colors cursor-pointer"
            >
              Decline request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
