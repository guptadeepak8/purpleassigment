import type { Metadata, Viewport } from "next";
import { Geist, Figtree, DM_Sans, Urbanist } from "next/font/google";
import { AuthProvider } from "@/context/AuthContext";
import { BookingProvider } from "@/context/BookingContext";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const urbanist = Urbanist({
  subsets: ["latin"],
  variable: "--font-urbanist",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://creators.app"),
  applicationName: "Creators.app",
  title: {
    default: "Creators.app — Creator Sign In, Onboarding & Bookings",
    template: "%s | Creators.app",
  },
  description:
    "Creator sign-in, onboarding, website preview customization, and 1:1 call bookings workspace for Creators.app.",
  keywords: [
    "Creators.app",
    "creator onboarding",
    "creator bookings",
    "1:1 calls",
    "availability scheduling",
  ],
  openGraph: {
    type: "website",
    siteName: "Creators.app",
    title: "Creators.app — Creator Sign In, Onboarding & Bookings",
    description:
      "Sign in, customize your creator website, and manage 1:1 call bookings and availability.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Creators.app — Creator Sign In, Onboarding & Bookings",
    description:
      "Sign in, customize your creator website, and manage 1:1 call bookings and availability.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${figtree.variable} ${dmSans.variable} ${urbanist.variable}`}
    >
      <body className="font-[family-name:var(--font-geist)] antialiased bg-white text-[#16151a] selection:bg-[#5b26f8]/15 selection:text-[#16151a]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-[8px] focus:bg-[#16151A] focus:px-4 focus:py-2 focus:text-[13px] focus:font-medium focus:text-white focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#5B26F8]"
        >
          Skip to main content
        </a>
        <AuthProvider>
          <BookingProvider>{children}</BookingProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
