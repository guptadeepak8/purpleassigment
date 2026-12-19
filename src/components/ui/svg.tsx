import React from "react";

interface SvgIconProps {
  className?: string;
  size?: number;
}

export function GoogleIcon({ className, size = 17 }: SvgIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
    >
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 000 10.76l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

export function AppleIcon({ className }: SvgIconProps) {
  return (
    <svg
      width="16"
      height="17"
      viewBox="0 0 17 20"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M13.97 10.6c-.02-2.18 1.78-3.23 1.86-3.28-1.02-1.49-2.6-1.69-3.16-1.71-1.34-.14-2.62.79-3.3.79-.69 0-1.74-.77-2.86-.75-1.47.02-2.83.86-3.59 2.18-1.54 2.67-.39 6.62 1.1 8.78.73 1.06 1.6 2.25 2.75 2.21 1.1-.04 1.52-.71 2.86-.71 1.33 0 1.71.71 2.87.69 1.19-.02 1.94-1.08 2.66-2.14.84-1.23 1.19-2.42 1.21-2.48-.03-.01-2.37-.91-2.4-3.58zM11.77 4.21c.61-.74 1.02-1.76.91-2.79-.88.04-1.95.59-2.58 1.33-.56.65-1.06 1.7-.92 2.7.98.08 1.98-.5 2.59-1.24z" />
    </svg>
  );
}

export function YogaSilhouetteArt({ className }: { className?: string }) {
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
