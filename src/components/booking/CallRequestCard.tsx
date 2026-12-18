import React from "react";
import { CalendarDays, ChevronRight, Clock, Phone, Video } from "lucide-react";
import { CallRequest } from "@/types/booking";

interface CallRequestCardProps {
  request: CallRequest;
  onViewDetails: (request: CallRequest) => void;
  onDecline: (request: CallRequest) => void;
  onAccept: (request: CallRequest) => void;
}

export function CallRequestCard({
  request,
  onViewDetails,
  onDecline,
  onAccept,
}: CallRequestCardProps) {
  return (
    <article className="rounded-[16px] border border-[#E6E6EB] bg-white p-5 transition-colors hover:border-[#D4D4DC]">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="w-9 h-9 rounded-full bg-[#F2F2F4] text-[#16151A] text-[13px] font-semibold flex items-center justify-center shrink-0"
          >
            {request.initials}
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-[14.5px] font-semibold text-[#16151A]">
                {request.name}
              </h3>
              <span className="inline-flex items-center gap-1 text-[12px] text-[#71717A]">
                {request.callType === "Video" ? (
                  <Video className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                {request.callType} &middot; {request.duration}
              </span>
            </div>
            <p className="mt-0.5 text-[12.5px] text-[#71717A]">
              {request.handle} &middot; {request.meta}
            </p>
          </div>
        </div>

        <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1.5">
          <span className="text-[15px] font-bold text-[#16151A]">
            {request.price}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF4E6] px-2.5 py-0.5 text-[11px] font-medium text-[#B45309]">
            <Clock className="w-3 h-3" aria-hidden="true" />
            {request.respondIn}
          </span>
        </div>
      </div>

      <div className="mt-3.5 space-y-2">
        <p className="flex items-center gap-2 text-[13px] font-medium text-[#16151A]">
          <CalendarDays
            className="w-3.5 h-3.5 text-[#71717A]"
            aria-hidden="true"
          />
          <span>{request.dateLabel}</span>
        </p>

        {request.slotConflictNote && (
          <p className="inline-flex items-center gap-1.5 rounded-[8px] bg-[#F5F5F7] px-2.5 py-1 text-[11.5px] text-[#52525B]">
            <Clock className="w-3 h-3 text-[#71717A]" aria-hidden="true" />
            <span>{request.slotConflictNote}</span>
          </p>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="button"
          onClick={() => onViewDetails(request)}
          className="inline-flex items-center gap-1 text-[13px] font-medium text-[#16151A] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] rounded cursor-pointer"
        >
          <span>View details</span>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onDecline(request)}
            className="h-[36px] px-4 rounded-[9px] border border-[#E4E4E7] bg-white text-[13px] font-medium text-[#16151A] hover:bg-[#F8F8FA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] cursor-pointer"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => onAccept(request)}
            className="h-[36px] px-4 rounded-[9px] bg-[#16151A] text-[13px] font-medium text-white hover:bg-[#27262E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] cursor-pointer"
          >
            Accept
          </button>
        </div>
      </div>
    </article>
  );
}
