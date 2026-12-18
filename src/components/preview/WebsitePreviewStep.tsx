"use client";

import React, { useState } from "react";
import {
  BadgeCheck,
  Check,
  ChevronDown,
  ChevronRight,
  CreditCard,
  Image as ImageIcon,
  Link2,
  Pin,
  RotateCcw,
  Send,
} from "lucide-react";
import {
  ACCENT_COLORS,
  AccentColorId,
  CreatorProfile,
  FONT_OPTIONS,
  FontId,
  SAMPLE_HIGHLIGHTS,
  SAMPLE_POSTS,
  SAMPLE_SUBSCRIPTIONS,
  SAMPLE_UPCOMING_EVENT,
} from "@/data/mockData";

interface WebsitePreviewStepProps {
  profile: CreatorProfile;
  onStartOver: () => void;
  onContinueToBookings?: (initialView: "intro" | "calls") => void;
}

function SunsetCoverArt() {
  return (
    <div
      className="relative w-full h-[148px] rounded-[10px] overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #64748B 0%, #94A3B8 26%, #D6B4A1 54%, #F2C6B4 70%, #7C6A72 86%, #27222A 100%)",
      }}
      aria-hidden="true"
    >
      {/* Subtle sunset glow */}
      <div
        className="absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 w-28 h-16 rounded-full blur-xl opacity-80"
        style={{ background: "#FFE0C2" }}
      />
      {/* Horizon line */}
      <div className="absolute inset-x-0 bottom-[26%] h-[1px] bg-white/30" />
      {/* Minimalist yoga silhouette */}
      <svg
        viewBox="0 0 180 150"
        className="absolute inset-0 w-full h-full"
        fill="none"
      >
        <path
          d="M118 42c3.5 0 6.5-3 6.5-6.5S121.5 29 118 29s-6.5 3-6.5 6.5S114.5 42 118 42z"
          fill="#1B191E"
        />
        <path
          d="M150 22l-26 24-22 14-14 26 28 6 12-18 14-30 14-16c2-2 1-5-1-6s-4-1-5 0z"
          fill="#1B191E"
        />
        <path
          d="M88 86l-28 42h14l22-30 18 14 22 16h12l-30-32-30-10z"
          fill="#1B191E"
        />
        <path
          d="M104 62l-34-8c-3-1-6 1-6 4s2 5 5 6l29 8 6-10z"
          fill="#1B191E"
        />
      </svg>
    </div>
  );
}

export function WebsitePreviewStep({
  profile,
  onStartOver,
  onContinueToBookings,
}: WebsitePreviewStepProps) {
  const [selectedColorId, setSelectedColorId] =
    useState<AccentColorId>("purple");
  const [selectedFontId, setSelectedFontId] = useState<FontId>("geist");
  const [previewTab, setPreviewTab] = useState<"home" | "exclusive">("home");
  const [postFilter, setPostFilter] = useState<"all" | "members" | "public">(
    "all"
  );
  const [reminderSet, setReminderSet] = useState(false);
  const [subscribedTierId, setSubscribedTierId] = useState<string | null>(null);
  const [enquirySent, setEnquirySent] = useState(false);
  const [completionStatus, setCompletionStatus] = useState<
    null | "completed" | "skipped"
  >(null);

  const accent =
    ACCENT_COLORS.find((c) => c.id === selectedColorId) ?? ACCENT_COLORS[0];
  const font =
    FONT_OPTIONS.find((f) => f.id === selectedFontId) ?? FONT_OPTIONS[0];

  const displayName =
    [profile.firstName.trim(), profile.lastName.trim()]
      .filter(Boolean)
      .join(" ") || "Maya Chen";
  const displayUsername = profile.username.trim() || "aanya";
  const avatarSrc = profile.avatarUrl || "/images/avatar.png";

  const filteredPosts = SAMPLE_POSTS.filter((post) => {
    if (previewTab === "exclusive") return post.visibility === "members";
    if (postFilter === "all") return true;
    return post.visibility === postFilter;
  });

  return (
    <div className="min-h-screen bg-[#FCFCFD] px-4 sm:px-8 py-8 sm:py-11">
      <div className="max-w-[1180px] mx-auto">
        {/* Page Header */}
        <header className="text-center mb-8 sm:mb-10">
          <h1 className="text-[26px] sm:text-[32px] font-bold tracking-[-0.02em] text-[#16151A]">
            Here&apos;s your website
          </h1>
          <p className="mt-2 text-[14px] text-[#6B7280]">
            Preview and customize the look &mdash; you can always change this
            later.
          </p>
        </header>

        {/* Completion Feedback Banner */}
        {completionStatus && (
          <div
            role="status"
            className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-[14px] border border-[#E4E4E7] bg-white px-5 py-4 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white"
                style={{ backgroundColor: accent.hex }}
              >
                <Check className="w-4 h-4" />
              </span>
              <div>
                <p className="text-[14px] font-semibold text-[#16151A]">
                  {completionStatus === "completed"
                    ? `Your website creators.app/${displayUsername} is ready!`
                    : "Skipped to Dashboard (demo mode)"}
                </p>
                <p className="text-[12.5px] text-[#6B7280]">
                  Theme saved: {accent.label} accent &middot; {font.label} font.
                  All data is mocked locally.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onStartOver}
              className="inline-flex items-center justify-center gap-1.5 rounded-[8px] border border-[#E4E4E7] px-3.5 py-2 text-[12.5px] font-medium text-[#16151A] hover:bg-[#F4F4F5] transition-colors cursor-pointer shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Restart Demo Flow
            </button>
          </div>
        )}

        {/* Main 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.66fr_1fr] gap-6 items-start">
          {/* LEFT COLUMN: Browser Preview + Bottom Actions */}
          <div className="space-y-6">
            <section
              aria-label="Live creator website preview"
              className={`rounded-[16px] border border-[#E5E5EA] bg-white shadow-[0_12px_36px_rgba(0,0,0,0.06)] overflow-hidden ${font.className}`}
            >
              {/* Browser Window Chrome */}
              <div className="flex items-center gap-3 bg-[#ECEBE9] px-4 py-2.5 border-b border-[#E3E2DF]">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#CECDCA]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#CECDCA]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#CECDCA]" />
                </div>
                <div className="rounded-full bg-white px-3.5 py-1 text-[11.5px] text-[#52525B] shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                  creators.app/{displayUsername}
                </div>
              </div>

              {/* Mini Website Top Bar */}
              <div className="flex items-center justify-between px-4 sm:px-5 h-[44px] border-b border-[#F1F1F4]">
                <div className="flex items-center gap-4 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setPreviewTab("home")}
                    className={`h-[44px] border-b-2 transition-colors cursor-pointer ${
                      previewTab === "home"
                        ? "border-[#16151A] font-semibold text-[#16151A]"
                        : "border-transparent text-[#71717A] hover:text-[#16151A]"
                    }`}
                  >
                    Home
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewTab("exclusive")}
                    className={`h-[44px] border-b-2 transition-colors cursor-pointer ${
                      previewTab === "exclusive"
                        ? "border-[#16151A] font-semibold text-[#16151A]"
                        : "border-transparent text-[#71717A] hover:text-[#16151A]"
                    }`}
                  >
                    Exclusive
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[10.5px] font-medium text-[#16151A] px-1.5">
                    Log In
                  </span>
                  <span
                    className="inline-flex items-center justify-center rounded-[6px] px-3 py-1 text-[10.5px] font-medium text-white transition-colors"
                    style={{ backgroundColor: accent.hex }}
                  >
                    Join
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#ECECEF] text-[#71717A]"
                  >
                    <Send className="w-3 h-3" />
                  </span>
                </div>
              </div>

              {/* Mini Website Body (3 columns on md+) */}
              <div className="grid grid-cols-1 md:grid-cols-[182px_minmax(0,1fr)_154px] gap-4 p-4 sm:p-5">
                {/* Left Sidebar: Creator Card + Highlights */}
                <aside className="space-y-3">
                  <div className="rounded-[12px] bg-[#FAF9F7] pb-3.5 overflow-hidden">
                    <SunsetCoverArt />
                    <div className="px-3 text-center">
                      <div
                        className="relative -mt-7 mx-auto w-[50px] h-[50px] rounded-full overflow-hidden border-[2.5px] bg-white shadow-sm"
                        style={{ borderColor: accent.hex }}
                      >
                        <img
                          src={avatarSrc}
                          alt={displayName}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="mt-2 flex items-center justify-center gap-1">
                        <h2 className="text-[12.5px] font-bold text-[#16151A] truncate">
                          {displayName}
                        </h2>
                        <BadgeCheck
                          className="w-3.5 h-3.5 text-[#52525B] shrink-0"
                          aria-hidden="true"
                        />
                      </div>

                      <p className="mt-1 text-[9.5px] leading-[1.45] text-[#6B7280]">
                        Yoga teacher &amp; wellness coach &middot; slow living
                        advocate. Sharing what&apos;s helping me build a life
                        that feels good, one mindful step at a time{" "}
                        <span
                          className="font-medium"
                          style={{ color: accent.hex }}
                        >
                          see more
                        </span>
                      </p>

                      <div className="mt-3 grid grid-cols-2 gap-1.5">
                        <button
                          type="button"
                          onClick={() => setEnquirySent((prev) => !prev)}
                          className="rounded-[6px] py-1.5 px-2 text-[9.5px] font-medium text-white transition-opacity hover:opacity-90 cursor-pointer"
                          style={{ backgroundColor: accent.hex }}
                        >
                          {enquirySent ? "Enquiry Sent" : "Send Enquiry"}
                        </button>
                        <button
                          type="button"
                          className="inline-flex items-center justify-center gap-0.5 rounded-[6px] border border-[#E4E4E7] bg-white py-1.5 px-2 text-[9.5px] font-medium text-[#16151A] hover:bg-[#F4F4F5] cursor-pointer"
                        >
                          Connect
                          <ChevronDown className="w-2.5 h-2.5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Highlights Card */}
                  <div className="rounded-[10px] border border-[#F0F0F2] bg-[#FAF9F7] p-2.5">
                    <p className="text-[10px] font-semibold text-[#16151A] mb-2">
                      Highlights
                    </p>
                    <div className="grid grid-cols-6 gap-1">
                      {SAMPLE_HIGHLIGHTS.map((item) => (
                        <div
                          key={item}
                          className="flex flex-col items-center gap-1"
                        >
                          <span className="w-6 h-6 rounded-full bg-[#ECECE9] border border-[#E2E2DE]" />
                          <span className="text-[7.5px] text-[#71717A] truncate max-w-full">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </aside>

                {/* Center Column: Feed */}
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 mb-2.5">
                    {(
                      [
                        { id: "all", label: "All" },
                        { id: "members", label: "Members Only" },
                        { id: "public", label: "Public" },
                      ] as const
                    ).map((filter) => {
                      const active = postFilter === filter.id;
                      return (
                        <button
                          key={filter.id}
                          type="button"
                          onClick={() => setPostFilter(filter.id)}
                          className={`rounded-full px-2.5 py-1 text-[9.5px] font-medium transition-colors cursor-pointer ${
                            active
                              ? "bg-[#16151A] text-white"
                              : "bg-white border border-[#E4E4E7] text-[#52525B] hover:bg-[#F4F4F5]"
                          }`}
                        >
                          {filter.label}
                        </button>
                      );
                    })}
                  </div>

                  <p className="text-[10px] font-semibold text-[#16151A] mb-2">
                    Recent
                  </p>

                  <div className="space-y-4">
                    {filteredPosts.map((post) => (
                      <article key={post.id} className="space-y-1.5">
                        <div className="flex items-center gap-1.5 text-[9px] text-[#71717A]">
                          {post.pinned && (
                            <span className="inline-flex items-center gap-0.5 text-[#52525B]">
                              <Pin className="w-2.5 h-2.5" />
                              Pinned
                            </span>
                          )}
                          <span>{post.timeAgo}</span>
                        </div>

                        {post.type === "gallery" ? (
                          <>
                            <div className="grid grid-cols-[1.55fr_1fr] gap-1 rounded-[8px] overflow-hidden">
                              <div className="bg-[#CBCBC8] min-h-[126px] flex items-center justify-center text-[#71717A]">
                                <ImageIcon className="w-4 h-4" />
                              </div>
                              <div className="grid grid-rows-2 gap-1">
                                <div className="bg-[#CBCBC8] flex items-center justify-center text-[#71717A]">
                                  <ImageIcon className="w-3.5 h-3.5" />
                                </div>
                                {post.extraCount ? (
                                  <div className="grid grid-cols-2 gap-1">
                                    <div className="bg-[#CBCBC8] flex items-center justify-center text-[#71717A]">
                                      <ImageIcon className="w-3 h-3" />
                                    </div>
                                    <div className="bg-[#3B3B40] flex items-center justify-center text-[11px] font-semibold text-white">
                                      +{post.extraCount}
                                    </div>
                                  </div>
                                ) : (
                                  <div className="bg-[#CBCBC8] flex items-center justify-center text-[#71717A]">
                                    <ImageIcon className="w-3.5 h-3.5" />
                                  </div>
                                )}
                              </div>
                            </div>
                            <p className="text-[10px] font-medium text-[#16151A]">
                              {post.caption}
                            </p>
                          </>
                        ) : (
                          <div className="text-[10px] leading-[1.45] text-[#27272A]">
                            <p>{post.caption}</p>
                            <span className="inline-block mt-0.5 font-semibold text-[#16151A]">
                              see more
                            </span>
                          </div>
                        )}
                      </article>
                    ))}
                  </div>
                </div>

                {/* Right Sidebar: Upcoming Event + Subscriptions */}
                <aside className="space-y-3.5">
                  {/* Upcoming Event Card */}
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
                        onClick={() => setReminderSet((prev) => !prev)}
                        className="mt-2.5 inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[9px] font-semibold text-[#16151A] hover:bg-white/90 transition-colors cursor-pointer"
                      >
                        {reminderSet ? (
                          <>
                            <Check className="w-2.5 h-2.5" />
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
                        <ChevronRight className="w-2.5 h-2.5" />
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
              </div>
            </section>

            {/* Bottom Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  if (onContinueToBookings) {
                    onContinueToBookings("intro");
                  } else {
                    setCompletionStatus("completed");
                  }
                }}
                className="h-[46px] px-6 rounded-[10px] text-[14px] font-medium text-white shadow-sm transition-opacity hover:opacity-92 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] focus-visible:ring-offset-2 cursor-pointer"
                style={{ backgroundColor: accent.hex }}
              >
                Complete Building the Website
              </button>
              <button
                type="button"
                onClick={() => {
                  if (onContinueToBookings) {
                    onContinueToBookings("calls");
                  } else {
                    setCompletionStatus("skipped");
                  }
                }}
                className="h-[46px] px-6 rounded-[10px] bg-white border border-[#E4E4E7] text-[14px] font-medium text-[#16151A] hover:bg-[#F8F8FA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] focus-visible:ring-offset-2 cursor-pointer"
              >
                Skip to Dashboard
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: Make it yours + Feature Highlights */}
          <div className="space-y-4">
            {/* Customizer Card */}
            <section
              aria-label="Customize website appearance"
              className="rounded-[16px] border border-[#E5E5EA] bg-white p-6 shadow-[0_8px_28px_rgba(0,0,0,0.04)]"
            >
              <h2 className="text-[19px] font-bold tracking-[-0.015em] text-[#16151A]">
                Make it yours
              </h2>
              <p className="mt-1.5 text-[13px] text-[#6B7280]">
                Pick a look for your site. You can change this anytime.
              </p>

              {/* Color Swatches */}
              <div className="mt-5">
                <p className="text-[13px] text-[#52525B] mb-3">Color</p>
                <div
                  className="grid grid-cols-4 gap-3"
                  role="radiogroup"
                  aria-label="Accent color"
                >
                  {ACCENT_COLORS.map((colorOption) => {
                    const isSelected = colorOption.id === selectedColorId;
                    return (
                      <button
                        key={colorOption.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => setSelectedColorId(colorOption.id)}
                        className="flex flex-col items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] rounded-lg py-1 cursor-pointer"
                      >
                        <span
                          className={`w-[38px] h-[38px] rounded-full transition-transform ${
                            isSelected
                              ? "ring-2 ring-[#16151A] ring-offset-2 scale-[1.03]"
                              : "hover:scale-105"
                          }`}
                          style={{ backgroundColor: colorOption.hex }}
                        />
                        <span
                          className={`text-[11.5px] ${
                            isSelected
                              ? "font-medium text-[#16151A]"
                              : "text-[#6B7280]"
                          }`}
                        >
                          {colorOption.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Font Selector */}
              <div className="mt-6">
                <p className="text-[13px] text-[#52525B] mb-3">Font</p>
                <div
                  className="space-y-2.5"
                  role="radiogroup"
                  aria-label="Website font"
                >
                  {FONT_OPTIONS.map((fontOption) => {
                    const isSelected = fontOption.id === selectedFontId;
                    return (
                      <button
                        key={fontOption.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => setSelectedFontId(fontOption.id)}
                        className={`w-full flex items-center gap-3.5 rounded-[10px] bg-[#EFECE7] px-4 py-3 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] cursor-pointer ${
                          fontOption.className
                        } ${
                          isSelected
                            ? "border-[1.5px] border-[#16151A] text-[#16151A]"
                            : "border-[1.5px] border-transparent text-[#27272A] hover:bg-[#E7E4DE]"
                        }`}
                      >
                        <span className="text-[16px] font-medium w-6">Aa</span>
                        <span className="text-[13.5px] font-medium">
                          {fontOption.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Feature Highlights Card */}
            <section
              aria-label="Creator website benefits"
              className="rounded-[16px] border border-[#E5E5EA] bg-white p-6 shadow-[0_8px_28px_rgba(0,0,0,0.04)]"
            >
              <ul className="space-y-4 text-[13.5px] text-[#52525B]">
                <li className="flex items-center gap-3">
                  <ImageIcon
                    className="w-[17px] h-[17px] text-[#52525B] shrink-0"
                    aria-hidden="true"
                  />
                  <span>Post exclusive content for your subscribers</span>
                </li>
                <li className="flex items-center gap-3">
                  <CreditCard
                    className="w-[17px] h-[17px] text-[#52525B] shrink-0"
                    aria-hidden="true"
                  />
                  <span>Sell memberships &amp; one-off unlocks</span>
                </li>
                <li className="flex items-center gap-3">
                  <Link2
                    className="w-[17px] h-[17px] text-[#52525B] shrink-0"
                    aria-hidden="true"
                  />
                  <span>Replace every other bio link with this one</span>
                </li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
