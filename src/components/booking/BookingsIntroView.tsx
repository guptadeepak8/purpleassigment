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
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-[24px] sm:text-[26px] font-bold tracking-[-0.02em] text-[#16151A]">
            Bookings
          </h1>
          <p className="mt-1 text-[13.5px] text-[#6B7280]">
            Get booked for 1:1 calls by fans and brands.
          </p>
        </div>

        <button
          type="button"
          onClick={onGoToCalls}
          className="self-start sm:self-auto text-[13px] font-medium text-[#52525B] hover:text-[#16151A] underline underline-offset-4 cursor-pointer"
        >
          View demo bookings dashboard &rarr;
        </button>
      </div>

      {/* Dark Hero Banner */}
      <section className="relative overflow-hidden rounded-[20px] bg-[#16151A] px-6 py-8 sm:px-10 sm:py-11 text-white">
        {/* Subtle concentric rings on right */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute -right-10 top-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full border border-white/[0.06]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute right-6 top-1/2 -translate-y-1/2 w-[250px] h-[250px] rounded-full border border-white/[0.07]"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.2fr_0.9fr] gap-8 items-center">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#9A9AA3]">
              BOOKINGS &middot; 1:1 CALLS
            </p>
            <h2 className="mt-3 text-[28px] sm:text-[36px] font-bold leading-[1.15] tracking-[-0.02em]">
              Get paid for your time, and let brands come to you
            </h2>
            <p className="mt-4 max-w-[460px] text-[14px] leading-[1.6] text-[#B4B4BC]">
              Fans book paid video or voice calls with you. Brands book calls to
              talk collabs. You set the hours and prices &mdash; and approve
              every request.
            </p>

            <div className="mt-6">
              <button
                type="button"
                onClick={onSetupBookings}
                className="inline-flex items-center gap-2 rounded-[10px] bg-white px-5 py-3 text-[14px] font-semibold text-[#16151A] hover:bg-[#F3F3F5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#16151A] cursor-pointer"
              >
                <span>Set up bookings</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            <p className="mt-4 text-[12px] text-[#7D7D87]">
              Takes about 3 minutes. Nothing goes live until you share your
              link.
            </p>
          </div>

          {/* Floating Request Preview Card */}
          <div className="flex flex-col items-center lg:items-end justify-center gap-4">
            <div className="w-full max-w-[270px] rounded-[16px] bg-white p-4 text-[#16151A] shadow-[0_20px_50px_rgba(0,0,0,0.4)] rotate-[2deg]">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-full bg-[#F1F1F3] text-[11px] font-semibold text-[#52525B] flex items-center justify-center shrink-0">
                    P
                  </span>
                  <div>
                    <p className="text-[13px] font-semibold leading-tight">
                      Priya Sharma
                    </p>
                    <p className="text-[11px] text-[#71717A] mt-0.5">
                      Video &middot; 30 min &middot; Thu 4:00 PM
                    </p>
                  </div>
                </div>
                <span className="text-[12.5px] font-bold">₹1,500</span>
              </div>

              <div className="mt-3.5 grid grid-cols-2 gap-2">
                <span className="rounded-[8px] border border-[#E4E4E7] py-1.5 text-center text-[12px] font-medium text-[#16151A]">
                  Decline
                </span>
                <span className="rounded-[8px] bg-[#16151A] py-1.5 text-center text-[12px] font-medium text-white">
                  Accept
                </span>
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[11.5px] font-medium text-[#16151A] shadow-md mr-2">
              <Handshake className="w-3.5 h-3.5 text-[#52525B]" />
              <span>Nike wants a collab call</span>
            </div>
          </div>
        </div>
      </section>

      {/* Get Started 2-Step Card */}
      <section className="rounded-[16px] border border-[#E6E6EB] bg-white overflow-hidden">
        <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 border-b border-[#EFEFF2]">
          <p className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#71717A]">
            GET STARTED &middot; 2 STEPS &middot; 2 IS OPTIONAL
          </p>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1" aria-hidden="true">
              <span className="w-5 h-1 rounded-full bg-[#E4E4E7]" />
              <span className="w-5 h-1 rounded-full bg-[#E4E4E7]" />
            </span>
            <span className="text-[11.5px] text-[#71717A]">0 of 2 done</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#EFEFF2]">
          <div className="p-5 sm:p-6">
            <span className="inline-flex w-6 h-6 items-center justify-center rounded-[6px] bg-[#F4F4F5] text-[12px] font-semibold text-[#16151A]">
              1
            </span>
            <h3 className="mt-3 text-[15px] font-semibold text-[#16151A]">
              Set your hours &amp; prices
            </h3>
            <p className="mt-1.5 text-[13px] text-[#6B7280] leading-relaxed">
              Pick when people can book you and what each call costs &mdash; all
              on one page.
            </p>
            <button
              type="button"
              onClick={onSetupBookings}
              className="mt-5 inline-flex items-center gap-2 rounded-[8px] bg-[#16151A] px-4 py-2.5 text-[13px] font-medium text-white hover:bg-[#27262E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] cursor-pointer"
            >
              <CalendarDays className="w-3.5 h-3.5" />
              <span>Set hours &amp; prices</span>
            </button>
          </div>

          <div className="p-5 sm:p-6">
            <span className="inline-flex w-6 h-6 items-center justify-center rounded-[6px] bg-[#F4F4F5] text-[12px] font-semibold text-[#16151A]">
              2
            </span>
            <div className="mt-3 flex items-center gap-2">
              <h3 className="text-[15px] font-semibold text-[#16151A]">
                Let AI take brand calls
              </h3>
              <span className="rounded-full bg-[#F4F4F5] px-2 py-0.5 text-[11px] font-medium text-[#71717A]">
                Optional
              </span>
            </div>
            <p className="mt-1.5 text-[13px] text-[#6B7280] leading-relaxed">
              Your AI agent talks in your voice, finds out budget and timeline,
              and sends you a summary.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
