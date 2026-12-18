import type { Metadata } from "next";
import { CreatorFlowApp } from "@/components/CreatorFlowApp";

export const metadata: Metadata = {
  title: "Creator Sign In & Onboarding",
  description:
    "Sign in or create your Creators.app account, complete your creator profile, and customize your public website.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return <CreatorFlowApp />;
}
