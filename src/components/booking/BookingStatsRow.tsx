import React from "react";
import { Radio, TrendingUp } from "lucide-react";
import { BOOKING_STATS } from "@/data/bookingData";

export function BookingStatsRow() {
  return (
    <section
      aria-label="Booking metrics overview"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
    >
      {BOOKING_STATS.map((stat) => (
        <div
          key={stat.id}
          className="min-h-33.5 rounded-[7px] border border-[#ededed] bg-white pt-2.5 px-2.5 pb-6 flex flex-col justify-between gap-5"
        >
          <div className="min-h-16 rounded bg-[#f5f5f5] p-1.5 flex flex-col justify-between gap-1.25">
            <div className="flex items-center gap-1.5 text-[15px] leading-tight text-[#757575]">
              <span className="inline-flex items-center justify-center rounded bg-[#e5deeb] p-0.5">
                <Radio className="w-3.5 h-3.5 text-[#592eff]" aria-hidden="true" />
              </span>
              <span>{stat.label}</span>
            </div>
            <p className="text-lg leading-tight font-semibold text-black">
              {stat.value}
            </p>
          </div>
          <p className="px-1 flex items-center gap-1.5 text-base leading-tight text-[#929292]">
            <TrendingUp
              className="w-4 h-4 text-[#339933] shrink-0"
              aria-hidden="true"
            />
            <span className="font-semibold text-[#339933]">{stat.delta}</span>
            <span>from last week</span>
          </p>
        </div>
      ))}
    </section>
  );
}
