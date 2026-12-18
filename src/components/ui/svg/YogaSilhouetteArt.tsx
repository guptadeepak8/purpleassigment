import React from "react";

interface YogaSilhouetteArtProps {
  className?: string;
}

export function YogaSilhouetteArt({ className }: YogaSilhouetteArtProps) {
  return (
    <svg
      viewBox="0 0 180 150"
      className={className ?? "absolute inset-0 w-full h-full"}
      fill="none"
      aria-hidden="true"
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
  );
}
