import React from "react";
import { Radio, TrendingUp } from "lucide-react";
import { BOOKING_STATS } from "@/data/bookingData";

export function BookingStatsRow() {
  return (
    <section
      aria-label="Booking metrics overview"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-[16px]"
    >
      {BOOKING_STATS.map((stat) => (
        <div
          key={stat.id}
          className="min-h-[134px] rounded-[7px] border border-[#ededed] bg-white pt-[10px] px-[10px] pb-[24px] flex flex-col justify-between gap-[20px]"
        >
          <div className="min-h-[64px] rounded-[4px] bg-[#f5f5f5] p-[6px] flex flex-col justify-between gap-[5px]">
            <div className="flex items-center gap-[6px] text-[15px] leading-tight text-[#757575]">
              <span className="inline-flex items-center justify-center rounded-[4px] bg-[#e5deeb] p-[2px]">
                <Radio className="w-3.5 h-3.5 text-[#592eff]" aria-hidden="true" />
              </span>
              <span>{stat.label}</span>
            </div>
            <p className="text-[18px] leading-tight font-semibold text-black">
              {stat.value}
            </p>
          </div>
          <p className="px-1 flex items-center gap-1.5 text-[16px] leading-tight text-[#929292]">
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
