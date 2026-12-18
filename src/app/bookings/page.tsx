import type { Metadata } from "next";
import { BookingsWorkspace } from "@/components/booking/BookingsWorkspace";

export const metadata: Metadata = {
  title: "Bookings & Availability",
  description:
    "Manage 1:1 video and voice call requests from fans and brands, upcoming sessions, and weekly availability.",
  alternates: {
    canonical: "/bookings",
  },
};

export default function BookingsPage() {
  return <BookingsWorkspace initialView="calls" />;
}
