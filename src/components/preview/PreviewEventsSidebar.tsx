"use client";

import React, { useState } from "react";
import { Check, ChevronRight } from "lucide-react";
import {
  SAMPLE_SUBSCRIPTIONS,
  SAMPLE_UPCOMING_EVENT,
} from "@/data/mockData";
import { AccentColorOption } from "@/types/creator";

interface PreviewEventsSidebarProps {
  accent: AccentColorOption;
}

export function PreviewEventsSidebar({ accent }: PreviewEventsSidebarProps) {
  const [reminderSet, setReminderSet] = useState(false);
  const [subscribedTierId, setSubscribedTierId] = useState<string | null>(null);

  return (
    <aside className="space-y-3.5" aria-label="Upcoming events and subscriptions">
      <div>
        <div
          className="rounded-[12px] p-3 text-white relative overflow-hidden"
          style={{ background: accent.eventGradient }}
        >
          <span
            className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[7.5px] font-semibold tracking-[0.04em] uppercase"
            style={{ backgroundColor: accent.badgeBg }}
          >
            <span className="w-1 h-1 rounded-full bg-white" />
            {SAMPLE_UPCOMING_EVENT.badge}
          </span>

          <h3 className="mt-7 text-[11px] font-semibold leading-[1.3]">
            {SAMPLE_UPCOMING_EVENT.title}
          </h3>

          <p className="mt-1 text-[8.5px] text-white/75">
            {SAMPLE_UPCOMING_EVENT.schedule}
          </p>

          <button
            type="button"
            aria-pressed={reminderSet}
            onClick={() => setReminderSet((prev) => !prev)}
            className="mt-2.5 inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[9px] font-semibold text-[#16151A] hover:bg-white/90 transition-colors cursor-pointer"
          >
            {reminderSet ? (
              <>
                <Check className="w-2.5 h-2.5" aria-hidden="true" />
                Reminder Set
              </>
            ) : (
              "Set Reminder"
            )}
          </button>
        </div>

        <div
          className="mt-1.5 flex items-center justify-center gap-1"
          aria-hidden="true"
        >
          <span className="w-2.5 h-1 rounded-full bg-[#16151A]" />
          <span className="w-1 h-1 rounded-full bg-[#D4D4D8]" />
          <span className="w-1 h-1 rounded-full bg-[#D4D4D8]" />
        </div>
      </div>

      {/* Subscriptions */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-[10.5px] font-semibold text-[#16151A]">
            Subscriptions
          </h3>
          <span className="inline-flex items-center text-[9px] text-[#71717A]">
            View all
            <ChevronRight className="w-2.5 h-2.5" aria-hidden="true" />
          </span>
        </div>

        {SAMPLE_SUBSCRIPTIONS.map((tier) => {
          const isSubscribed = subscribedTierId === tier.id;
          return (
            <div
              key={tier.id}
              className="rounded-[10px] border border-[#EFECE7] bg-[#F7F6F3] p-2.5"
            >
              <p className="text-[9.5px] font-semibold text-[#16151A]">
                {tier.name}
              </p>
              <p className="mt-0.5 text-[12px] font-bold text-[#16151A]">
                {tier.price}
                <span className="text-[8.5px] font-normal text-[#71717A]">
                  {" "}
                  {tier.period}
                </span>
              </p>
              <p className="mt-0.5 text-[8.5px] text-[#71717A]">
                {tier.description}
              </p>
              <button
                type="button"
                aria-pressed={isSubscribed}
                onClick={() =>
                  setSubscribedTierId(isSubscribed ? null : tier.id)
                }
                className="mt-2 w-full rounded-[6px] py-1.5 text-[9.5px] font-medium text-white transition-opacity hover:opacity-90 cursor-pointer"
                style={{ backgroundColor: accent.hex }}
              >
                {isSubscribed ? "Subscribed ✓" : "Subscribe"}
              </button>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
