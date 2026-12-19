"use client";

import React from "react";
import { ArrowUpRight, CalendarDays, Handshake } from "lucide-react";

interface BookingsIntroViewProps {
  onSetupBookings: () => void;
  onGoToCalls: () => void;
}

export function BookingsIntroView({
  onSetupBookings,
  onGoToCalls,
}: BookingsIntroViewProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-[28px] leading-[34px] font-semibold text-[#18171d]">
            Bookings
          </h1>
          <p className="mt-1 text-sm text-[#5f5f69]">
            Get booked for 1:1 calls by fans and brands.
          </p>
        </div>

        <button
          type="button"
          onClick={onGoToCalls}
          className="self-start sm:self-auto text-[13px] font-medium text-[#5f5f69] hover:text-[#18171d] underline underline-offset-4 cursor-pointer"
        >
          View demo bookings dashboard &rarr;
        </button>
      </div>

      {/* Dark Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-[#18171d] px-6 py-8 sm:px-14 sm:py-13 text-white">
        {/* Subtle concentric rings on right */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute -right-10 top-1/2 -translate-y-1/2 w-95 h-95 rounded-full border border-white/[0.06]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute right-6 top-1/2 -translate-y-1/2 w-62.5 h-62.5 rounded-full border border-white/[0.07]"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.2fr_0.9fr] gap-10 items-center">
          <div>
            <p className="text-xs font-semibold tracking-[2px] uppercase text-[#aaa8b4]">
              BOOKINGS &middot; 1:1 CALLS
            </p>
            <h2 className="mt-3 text-3xl sm:text-[38px] font-semibold leading-[46px] tracking-[-0.02em]">
              Get paid for your time, and let brands come to you
            </h2>
            <p className="mt-4 max-w-130 text-base leading-[25px] text-[#c8c7d0]">
              Fans book paid video or voice calls with you. Brands book calls to
              talk collabs. You set the hours and prices &mdash; and approve
              every request.
            </p>

            <div className="mt-7">
              <button
                type="button"
                onClick={onSetupBookings}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5.5 py-3.5 text-[15px] font-semibold text-[#18171d] hover:bg-[#f1f0ec] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#18171d] cursor-pointer"
              >
                <span>Set up bookings</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            <p className="mt-4 text-[13px] text-[#9695a0]">
              Takes about 3 minutes. Nothing goes live until you share your
              link.
            </p>
          </div>

          {/* Floating Request Preview Card */}
          <div className="flex flex-col items-center lg:items-end justify-center gap-4">
            <div className="w-65 rounded-[14px] bg-white p-4 text-[#18171d] shadow-[0_20px_50px_rgba(0,0,0,0.4)] rotate-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-full bg-[#f5f6f9] text-[11px] font-semibold text-[#5f5f69] flex items-center justify-center shrink-0">
                    P
                  </span>
                  <div>
                    <p className="text-[13px] font-semibold leading-tight">
                      Priya Sharma
                    </p>
                    <p className="text-[11px] text-[#6c6c77] mt-0.5">
                      Video &middot; 30 min &middot; Thu 4:00 PM
                    </p>
                  </div>
                </div>
                <span className="text-[13px] font-bold">₹1,500</span>
              </div>

              <div className="mt-3.5 grid grid-cols-2 gap-2">
                <span className="rounded-lg border border-[#e2e0e6] py-1.5 text-center text-xs font-medium text-[#18171d]">
                  Decline
                </span>
                <span className="rounded-lg bg-[#18171d] py-1.5 text-center text-xs font-medium text-white">
                  Accept
                </span>
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-[#18171d] shadow-md mr-2">
              <Handshake className="w-3.5 h-3.5 text-[#5f5f69]" />
              <span>Nike wants a collab call</span>
            </div>
          </div>
        </div>
      </section>

      {/* Get Started 2-Step Card */}
      <section className="rounded-[20px] border border-[#e2e0e6] bg-white overflow-hidden">
        <div className="flex items-center justify-between px-5 sm:px-7 py-4.5 border-b border-[#f0eeeb]">
          <p className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#6c6c77]">
            GET STARTED &middot; 2 STEPS &middot; 2 IS OPTIONAL
          </p>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5" aria-hidden="true">
              <span className="w-7 h-1 rounded-full bg-[#e2e0e6]" />
              <span className="w-7 h-1 rounded-full bg-[#e2e0e6]" />
            </span>
            <span className="text-xs text-[#6c6c77]">0 of 2 done</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#f0eeeb]">
          <div className="px-5 sm:px-7 pt-6 pb-7 flex flex-col gap-2.5 items-start">
            <span className="inline-flex w-7.5 h-7.5 items-center justify-center rounded-lg bg-[#f5f6f9] text-[13px] font-semibold text-[#18171d]">
              1
            </span>
            <h3 className="text-[17px] font-semibold text-[#18171d]">
              Set your hours &amp; prices
            </h3>
            <p className="text-sm leading-[21px] text-[#5f5f69]">
              Pick when people can book you and what each call costs &mdash; all
              on one page.
            </p>
            <button
              type="button"
              onClick={onSetupBookings}
              className="mt-3 inline-flex items-center gap-2 rounded-[10px] bg-[#18171d] px-4.5 py-2.75 text-sm font-semibold text-white hover:bg-[#2a2932] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#592eff] cursor-pointer"
            >
              <CalendarDays className="w-4 h-4" />
              <span>Set hours &amp; prices</span>
            </button>
          </div>

          <div className="px-5 sm:px-7 pt-6 pb-7 flex flex-col gap-2.5 items-start">
            <span className="inline-flex w-7.5 h-7.5 items-center justify-center rounded-lg bg-[#f5f6f9] text-[13px] font-semibold text-[#18171d]">
              2
            </span>
            <div className="flex items-center gap-2">
              <h3 className="text-[17px] font-semibold text-[#18171d]">
                Let AI take brand calls
              </h3>
              <span className="rounded-full bg-[#f5f6f9] px-2.5 py-0.5 text-[11px] font-medium text-[#6c6c77]">
                Optional
              </span>
            </div>
            <p className="text-sm leading-[21px] text-[#5f5f69]">
              Your AI agent talks in your voice, finds out budget and timeline,
              and sends you a summary.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
