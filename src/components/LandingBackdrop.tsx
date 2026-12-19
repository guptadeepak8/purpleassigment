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
          blurred ? "blur-sm opacity-40 scale-[1.005]" : ""
        }`}
      >
        {/* Top Navigation Bar */}
        <header className="w-full bg-[#f5f5f5] border-b border-[#e5e5e5]">
          <div className="w-full px-[24px] py-[16px] min-h-[65px] flex items-center justify-between gap-4">
            <div
              className="w-[110px] h-[24px] bg-[#bfbfbf] rounded-[2px] shrink-0"
              aria-label="Brand placeholder"
            />

            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-[32px] text-[14px] leading-[17px] text-[#737373]"
            >
              <span>Nav 1</span>
              <span>Nav 2</span>
              <span>Nav 3</span>
              <span>Nav 4</span>
            </nav>

            <div className="flex items-center gap-[16px] sm:gap-[24px]">
              <button
                type="button"
                onClick={onOpenAuth}
                tabIndex={blurred ? -1 : 0}
                className="text-[14px] leading-[17px] font-normal text-[#000100] hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#592eff] rounded px-2 py-1.5 cursor-pointer"
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={onOpenAuth}
                tabIndex={blurred ? -1 : 0}
                className="px-[16px] py-[8px] rounded-[4px] bg-[#1e1e1e] text-white text-[14px] leading-[17px] font-normal hover:bg-[#333333] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#592eff] cursor-pointer"
              >
                Join as a Creator
              </button>
            </div>
          </div>
        </header>

        {/* Lo-Fi Hero Section */}
        <main
          id="main-content"
          className="flex-1 flex flex-col items-center gap-[20px] px-[24px] py-[64px] sm:py-[96px]"
        >
          <p className="text-[12px] leading-[15px] font-normal tracking-[0.1em] uppercase text-[#8c8c8c]">
            PLACEHOLDER EYEBROW TEXT
          </p>

          <h1 className="max-w-[760px] text-center text-[34px] sm:text-[48px] font-bold leading-[1.2] text-[#333333]">
            Lo-Fi Dummy Headline Goes Here
          </h1>

          <p className="max-w-[560px] text-center text-[16px] sm:text-[18px] leading-[1.25] text-[#737373]">
            Placeholder supporting copy for the dummy landing page. This text
            stands in for real messaging until content is finalized.
          </p>

          <div className="flex items-center justify-center gap-[12px]">
            <button
              type="button"
              onClick={onOpenAuth}
              tabIndex={blurred ? -1 : 0}
              className="px-[24px] py-[12px] rounded-[4px] bg-[#4d4d4d] text-white text-[14px] leading-[17px] font-normal hover:bg-[#333333] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#592eff] cursor-pointer"
            >
              Get Started
            </button>
            <button
              type="button"
              onClick={onOpenAuth}
              tabIndex={blurred ? -1 : 0}
              className="px-[24px] py-[12px] rounded-[4px] bg-white border border-[#b3b3b3] text-[#4d4d4d] text-[14px] leading-[17px] font-normal hover:bg-[#f5f5f5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#592eff] cursor-pointer"
            >
              Learn More
            </button>
          </div>

          <div className="w-full max-w-[1000px] h-[260px] sm:h-[460px] bg-[#d9d9d9] flex items-center justify-center">
            <span className="text-[14px] leading-[17px] uppercase text-[#8c8c8c]">
              IMAGE PLACEHOLDER
            </span>
          </div>
        </main>
      </div>
    </div>
  );
}
