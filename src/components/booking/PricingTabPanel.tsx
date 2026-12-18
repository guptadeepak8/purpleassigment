"use client";

import React, { useState } from "react";

export function PricingTabPanel() {
  const [videoPrice, setVideoPrice] = useState("1500");
  const [voicePrice, setVoicePrice] = useState("800");

  return (
    <section
      aria-labelledby="call-pricing-heading"
      className="max-w-[640px] rounded-[16px] border border-[#E6E6EB] bg-white p-6 space-y-5"
    >
      <div>
        <h2
          id="call-pricing-heading"
          className="text-[16px] font-bold text-[#16151A]"
        >
          1:1 Call Pricing
        </h2>
        <p className="mt-1 text-[13px] text-[#6B7280]">
          Set your rates for fan video and voice calls.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-[12px] border border-[#E6E6EB] p-4">
          <label
            htmlFor="video-price"
            className="block text-[13px] font-semibold text-[#16151A]"
          >
            Video call (30 min)
          </label>
          <div className="mt-2 flex items-center rounded-[9px] border border-[#D4D4D8] px-3 h-[42px] focus-within:border-[#16151A] focus-within:ring-2 focus-within:ring-[#16151A]/15">
            <span className="text-[13.5px] text-[#71717A] mr-1.5">₹</span>
            <input
              id="video-price"
              type="number"
              min={0}
              value={videoPrice}
              onChange={(e) => setVideoPrice(e.target.value)}
              className="w-full text-[14px] font-medium text-[#16151A] focus:outline-none"
            />
          </div>
        </div>

        <div className="rounded-[12px] border border-[#E6E6EB] p-4">
          <label
            htmlFor="voice-price"
            className="block text-[13px] font-semibold text-[#16151A]"
          >
            Voice call (15 min)
          </label>
          <div className="mt-2 flex items-center rounded-[9px] border border-[#D4D4D8] px-3 h-[42px] focus-within:border-[#16151A] focus-within:ring-2 focus-within:ring-[#16151A]/15">
            <span className="text-[13.5px] text-[#71717A] mr-1.5">₹</span>
            <input
              id="voice-price"
              type="number"
              min={0}
              value={voicePrice}
              onChange={(e) => setVoicePrice(e.target.value)}
              className="w-full text-[14px] font-medium text-[#16151A] focus:outline-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
