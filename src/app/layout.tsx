import type { Metadata } from "next";
import { Geist, Figtree, DM_Sans, Urbanist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const urbanist = Urbanist({
  subsets: ["latin"],
  variable: "--font-urbanist",
});

export const metadata: Metadata = {
  title: "Creators.app — Creator Sign In & Onboarding",
  description:
    "Frontend implementation of the Creators.app creator sign-in, onboarding, and website preview flow.",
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
        {children}
      </body>
    </html>
  );
}
