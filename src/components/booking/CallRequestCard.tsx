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
    <article className="rounded-[14px] border border-[#e2e0e6] bg-white p-[20px] flex flex-col gap-[14px] transition-colors hover:border-[#c0bebc]">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="w-[24px] h-[24px] mt-0.5 rounded-full bg-[#f5f6f9] text-[#18171d] text-[11px] font-semibold flex items-center justify-center shrink-0"
          >
            {request.initials}
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-[15px] font-semibold text-[#18171d]">
                {request.name}
              </h3>
              <span className="inline-flex items-center gap-1 text-[12px] text-[#6c6c77]">
                {request.callType === "Video" ? (
                  <Video className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                {request.callType} &middot; {request.duration}
              </span>
            </div>
            <p className="mt-0.5 text-[12.5px] text-[#6c6c77]">
              {request.handle} &middot; {request.meta}
            </p>
          </div>
        </div>

        <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1.5">
          <span className="text-[15px] font-semibold text-[#18171d]">
            {request.price}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#fff4e5] px-[10px] py-[4px] text-[11px] font-medium text-[#b06810]">
            <Clock className="w-3 h-3" aria-hidden="true" />
            {request.respondIn}
          </span>
        </div>
      </div>

      <div className="space-y-2">
        <p className="flex items-center gap-2 text-[13px] font-medium text-[#18171d]">
          <CalendarDays
            className="w-3.5 h-3.5 text-[#6c6c77]"
            aria-hidden="true"
          />
          <span>{request.dateLabel}</span>
        </p>

        {request.slotConflictNote && (
          <p className="inline-flex items-center gap-1.5 rounded-[6px] bg-[#f5f6f9] px-[8px] py-[4px] text-[11px] text-[#353241]">
            <Clock className="w-3 h-3 text-[#6c6c77]" aria-hidden="true" />
            <span>{request.slotConflictNote}</span>
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="button"
          onClick={() => onViewDetails(request)}
          className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#18171d] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#592eff] rounded cursor-pointer"
        >
          <span>View details</span>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onDecline(request)}
            className="px-[14px] py-[8px] rounded-[10px] border border-[#e2e0e6] bg-white text-[13px] font-semibold text-[#18171d] hover:bg-[#f5f6f9] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#592eff] cursor-pointer"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => onAccept(request)}
            className="px-[14px] py-[8px] rounded-[10px] bg-[#18171d] text-[13px] font-semibold text-white hover:bg-[#2a2932] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#592eff] cursor-pointer"
          >
            Accept
          </button>
        </div>
      </div>
    </article>
  );
}
