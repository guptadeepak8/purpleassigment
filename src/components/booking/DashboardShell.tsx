"use client";

import React, { useRef, useState } from "react";
import {
  BarChart3,
  BookOpen,
  CalendarDays,
  ChevronRight,
  ChevronsUpDown,
  Handshake,
  Home,
  Image as ImageIcon,
  LogOut,
  Menu,
  MessageCircle,
  Wallet,
  X,
  Zap,
} from "lucide-react";

import { DashboardNavId } from "@/types/booking";
import { useDismissibleLayer } from "@/hooks/useDismissibleLayer";

export type { DashboardNavId };

interface DashboardShellProps {
  activeNav: DashboardNavId;
  onSelectNav: (nav: DashboardNavId) => void;
  username?: string;
  creatorName?: string;
  creatorEmail?: string;
  onSignOut?: () => void;
  children: React.ReactNode;
}

export function DashboardShell({
  activeNav,
  onSelectNav,
  username = "aanya",
  creatorName = "Karina Dang",
  creatorEmail = "karinadang.design@gmail.com",
  onSignOut,
  children,
}: DashboardShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const accountMenuRef = useRef<HTMLDivElement | null>(null);

  useDismissibleLayer({
    open: accountMenuOpen,
    containerRef: accountMenuRef,
    onDismiss: () => setAccountMenuOpen(false),
  });

  const siteInitials =
    username.slice(0, 2).toUpperCase() === "AA"
      ? "AK"
      : username.slice(0, 2).toUpperCase();

  const userInitials = creatorName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const navContent = (
    <div className="flex h-full flex-col bg-[#F7F7F8] border-r border-[#EAEAEF] px-3.5 py-4">
      {/* Brand */}
      <div className="flex items-center justify-between px-1.5 mb-5">
        <div className="flex items-center gap-2.5">
          <span
            className="w-6 h-6 rounded-[6px] bg-[#16151A] inline-block shrink-0"
            aria-hidden="true"
          />
          <span className="text-[14.5px] font-semibold tracking-[-0.01em] text-[#16151A]">
            Creators.app
          </span>
        </div>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="Close navigation menu"
          className="lg:hidden p-1 text-[#52525B] hover:text-[#16151A] rounded"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Your Website Card */}
      <div className="mb-5">
        <p className="px-1.5 mb-2 text-[10px] font-medium tracking-[0.06em] uppercase text-[#71717A]">
          YOUR WEBSITE
        </p>
        <div className="flex items-center justify-between gap-2 rounded-[12px] border border-[#E6E6EB] bg-white px-2.5 py-2 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-7 h-7 rounded-full bg-[#1E1E22] text-white text-[11px] font-semibold flex items-center justify-center shrink-0">
              {siteInitials}
            </span>
            <span className="text-[12.5px] font-medium text-[#16151A] truncate">
              creators.app/{username}
            </span>
          </div>
          <ChevronRight className="w-3.5 h-3.5 text-[#71717A] shrink-0" />
        </div>
      </div>

      {/* Navigation Sections */}
      <nav aria-label="Creator dashboard" className="flex-1 space-y-5 overflow-y-auto">
        <div>
          <p className="px-2 mb-1.5 text-[10px] font-medium tracking-[0.06em] uppercase text-[#71717A]">
            OVERVIEW
          </p>
          <ul className="space-y-0.5">
            <li>
              <button
                type="button"
                aria-current={activeNav === "home" ? "page" : undefined}
                onClick={() => {
                  onSelectNav("home");
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-2.5 rounded-[10px] px-2.5 py-2 text-[13.5px] transition-colors cursor-pointer ${
                  activeNav === "home"
                    ? "bg-white text-[#16151A] font-medium border border-[#E6E6EB] shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                    : "text-[#3F3F46] hover:bg-[#EFEFF2]"
                }`}
              >
                <Home className="w-4 h-4 text-[#52525B]" />
                <span>Home</span>
              </button>
            </li>
            <li>
              <button
                type="button"
                aria-current={activeNav === "bookings" ? "page" : undefined}
                onClick={() => {
                  onSelectNav("bookings");
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-2.5 rounded-[10px] px-2.5 py-2 text-[13.5px] transition-colors cursor-pointer ${
                  activeNav === "bookings"
                    ? "bg-white text-[#16151A] font-medium border border-[#E6E6EB] shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                    : "text-[#3F3F46] hover:bg-[#EFEFF2]"
                }`}
              >
                <CalendarDays className="w-4 h-4 text-[#52525B]" />
                <span>Bookings</span>
              </button>
            </li>
            <li>
              <span className="flex items-center gap-2.5 rounded-[10px] px-2.5 py-2 text-[13.5px] text-[#52525B]">
                <MessageCircle className="w-4 h-4 text-[#71717A]" />
                <span>Messages</span>
              </span>
            </li>
            <li>
              <span className="flex items-center gap-2.5 rounded-[10px] px-2.5 py-2 text-[13.5px] text-[#52525B]">
                <BarChart3 className="w-4 h-4 text-[#71717A]" />
                <span>Analytics</span>
              </span>
            </li>
          </ul>
        </div>

        <div>
          <p className="px-2 mb-1.5 text-[10px] font-medium tracking-[0.06em] uppercase text-[#71717A]">
            MAIN
          </p>
          <ul className="space-y-0.5">
            <li>
              <span className="flex items-center justify-between rounded-[10px] px-2.5 py-2 text-[13.5px] text-[#52525B]">
                <span className="flex items-center gap-2.5">
                  <Handshake className="w-4 h-4 text-[#71717A]" />
                  <span>Brands &amp; Work</span>
                </span>
                <span className="w-[18px] h-[18px] rounded-full bg-[#DC3545] text-white text-[10.5px] font-semibold flex items-center justify-center">
                  3
                </span>
              </span>
            </li>
            <li>
              <span className="flex items-center gap-2.5 rounded-[10px] px-2.5 py-2 text-[13.5px] text-[#52525B]">
                <Zap className="w-4 h-4 text-[#71717A]" />
                <span>DM Automation</span>
              </span>
            </li>
            <li>
              <span className="flex items-center gap-2.5 rounded-[10px] px-2.5 py-2 text-[13.5px] text-[#52525B]">
                <ImageIcon className="w-4 h-4 text-[#71717A]" />
                <span>Scheduling Posts</span>
              </span>
            </li>
          </ul>
        </div>

        <div>
          <p className="px-2 mb-1.5 text-[10px] font-medium tracking-[0.06em] uppercase text-[#71717A]">
            MORE
          </p>
          <ul className="space-y-0.5">
            <li>
              <span className="flex items-center gap-2.5 rounded-[10px] px-2.5 py-2 text-[13.5px] text-[#52525B]">
                <Wallet className="w-4 h-4 text-[#71717A]" />
                <span>Wallet &amp; Earnings</span>
              </span>
            </li>
            <li>
              <span className="flex items-center gap-2.5 rounded-[10px] px-2.5 py-2 text-[13.5px] text-[#52525B]">
                <BookOpen className="w-4 h-4 text-[#71717A]" />
                <span>Learn &amp; Earn</span>
              </span>
            </li>
          </ul>
        </div>
      </nav>

      {/* Bottom Profile Card */}
      <div className="mt-4 pt-3 relative" ref={accountMenuRef}>
        {accountMenuOpen && onSignOut && (
          <div
            role="menu"
            className="absolute bottom-full left-0 right-0 mb-2 rounded-[12px] border border-[#E6E6EB] bg-white p-1.5 shadow-lg z-20"
          >
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setAccountMenuOpen(false);
                onSignOut();
              }}
              className="w-full flex items-center gap-2 rounded-[8px] px-3 py-2 text-[12.5px] font-medium text-[#DC2626] hover:bg-[#FEF2F2] cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sign out</span>
            </button>
          </div>
        )}

        <button
          type="button"
          aria-haspopup={onSignOut ? "menu" : undefined}
          aria-expanded={onSignOut ? accountMenuOpen : undefined}
          onClick={() => {
            if (onSignOut) setAccountMenuOpen((prev) => !prev);
          }}
          className={`w-full flex items-center justify-between gap-2 rounded-[12px] border border-[#E6E6EB] bg-white px-2.5 py-2 text-left transition-colors ${
            onSignOut
              ? "hover:bg-[#FAFAFB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] cursor-pointer"
              : ""
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-full bg-[#1E1E22] text-white text-[11px] font-semibold flex items-center justify-center shrink-0">
              {userInitials}
            </span>
            <div className="min-w-0">
              <p className="text-[12.5px] font-semibold text-[#16151A] truncate">
                {creatorName}
              </p>
              <p className="text-[11px] text-[#71717A] truncate">
                {creatorEmail}
              </p>
            </div>
          </div>
          <ChevronsUpDown
            className="w-3.5 h-3.5 text-[#71717A] shrink-0"
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[236px] shrink-0 sticky top-0 h-screen">
        {navContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div className="w-[248px] h-full shadow-xl">{navContent}</div>
          <button
            type="button"
            aria-label="Close sidebar overlay"
            onClick={() => setMobileMenuOpen(false)}
            className="flex-1 bg-black/30"
          />
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Mobile Top Bar */}
        <div className="lg:hidden flex items-center justify-between px-4 h-14 border-b border-[#EAEAEF] bg-[#F7F7F8]">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            className="p-2 -ml-2 text-[#16151A] rounded-md"
          >
            <Menu className="w-5 h-5" />
          </button>
          <span className="text-[14px] font-semibold text-[#16151A]">
            Creators.app
          </span>
          <span className="w-9" />
        </div>

        <main
          id="main-content"
          className="flex-1 px-4 sm:px-8 py-6 sm:py-8 max-w-[1160px] w-full"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
