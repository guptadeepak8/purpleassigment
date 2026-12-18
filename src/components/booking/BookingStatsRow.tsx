import React from "react";
import { Radio, TrendingUp } from "lucide-react";
import { BOOKING_STATS } from "@/data/bookingData";

export function BookingStatsRow() {
  return (
    <section
      aria-label="Booking metrics overview"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5"
    >
      {BOOKING_STATS.map((stat) => (
        <div
          key={stat.id}
          className="rounded-[14px] border border-[#EAEAEF] bg-white p-3.5"
        >
          <div className="rounded-[10px] bg-[#F6F6F8] px-3 py-2.5">
            <div className="flex items-center gap-1.5 text-[12px] text-[#6B7280]">
              <Radio className="w-3.5 h-3.5 text-[#7C3AED]" aria-hidden="true" />
              <span>{stat.label}</span>
            </div>
            <p className="mt-1 text-[19px] font-bold text-[#16151A]">
              {stat.value}
            </p>
          </div>
          <p className="mt-2.5 px-1 flex items-center gap-1 text-[12px] text-[#6B7280]">
            <TrendingUp
              className="w-3.5 h-3.5 text-[#16A34A]"
              aria-hidden="true"
            />
            <span className="font-semibold text-[#16A34A]">{stat.delta}</span>
            <span>from last week</span>
          </p>
        </div>
      ))}
    </section>
  );
}
