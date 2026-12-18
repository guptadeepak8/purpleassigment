import React from "react";

interface LandingBackdropProps {
  blurred: boolean;
  onOpenAuth: () => void;
}

export function LandingBackdrop({ blurred, onOpenAuth }: LandingBackdropProps) {
  return (
    <div
      aria-hidden={blurred ? "true" : undefined}
      className={`min-h-screen w-full bg-[#FAFAFA] transition-all duration-300 ${
        blurred ? "pointer-events-none select-none" : ""
      }`}
    >
      <div
        className={`min-h-screen flex flex-col transition-all duration-300 ${
          blurred ? "blur-[8px] opacity-40 scale-[1.005]" : ""
        }`}
      >
        {/* Top Navigation Bar */}
        <header className="w-full bg-[#F5F5F5] border-b border-[#EBEBEB]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-[60px] flex items-center justify-between gap-4">
            <div
              className="w-[88px] sm:w-[96px] h-[22px] bg-[#BDBDBD] rounded-[2px] shrink-0"
              aria-label="Brand placeholder"
            />

            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-8 text-[13px] text-[#666666]"
            >
              <span>Nav 1</span>
              <span>Nav 2</span>
              <span>Nav 3</span>
              <span>Nav 4</span>
            </nav>

            <div className="flex items-center gap-4 sm:gap-5">
              <button
                type="button"
                onClick={onOpenAuth}
                tabIndex={blurred ? -1 : 0}
                className="text-[13px] font-medium text-[#1F1F1F] hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] rounded px-1.5 py-1 cursor-pointer"
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={onOpenAuth}
                tabIndex={blurred ? -1 : 0}
                className="h-[34px] px-4 rounded-[6px] bg-[#1A1A1A] text-white text-[13px] font-medium hover:bg-[#333333] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] cursor-pointer"
              >
                Join as a Creator
              </button>
            </div>
          </div>
        </header>

        {/* Lo-Fi Hero Section */}
        <main
          id="main-content"
          className="flex-1 flex flex-col items-center px-4 sm:px-6 pt-14 sm:pt-20 pb-20"
        >
          <p className="text-[10.5px] font-medium tracking-[0.14em] uppercase text-[#8C8C8C] mb-4">
            PLACEHOLDER EYEBROW TEXT
          </p>

          <h1 className="max-w-[540px] text-center text-[34px] sm:text-[48px] font-bold leading-[1.12] tracking-[-0.02em] text-[#2B2B2B] mb-5">
            Lo-Fi Dummy Headline Goes Here
          </h1>

          <p className="max-w-[460px] text-center text-[14px] sm:text-[15px] leading-[1.55] text-[#6E6E6E] mb-7">
            Placeholder supporting copy for the dummy landing page. This text
            stands in for real messaging until content is finalized.
          </p>

          <div className="flex items-center justify-center gap-3 mb-10">
            <button
              type="button"
              onClick={onOpenAuth}
              tabIndex={blurred ? -1 : 0}
              className="h-[38px] px-5 rounded-[6px] bg-[#404040] text-white text-[13px] font-medium hover:bg-[#262626] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] cursor-pointer"
            >
              Get Started
            </button>
            <button
              type="button"
              onClick={onOpenAuth}
              tabIndex={blurred ? -1 : 0}
              className="h-[38px] px-5 rounded-[6px] bg-white border border-[#D4D4D4] text-[#404040] text-[13px] font-medium hover:bg-[#F5F5F5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B26F8] cursor-pointer"
            >
              Learn More
            </button>
          </div>

          <div className="w-full max-w-[920px] aspect-[16/8.2] bg-[#D6D6D6] flex items-center justify-center">
            <span className="text-[12px] tracking-[0.06em] uppercase text-[#8A8A8A]">
              IMAGE PLACEHOLDER
            </span>
          </div>
        </main>
      </div>
    </div>
  );
}
