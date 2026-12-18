import {
  BookedConflict,
  BookingRules,
  BookingStat,
  CallRequest,
  DayAvailability,
  UnavailableRange,
  UpcomingCall,
} from "@/types/booking";

export * from "@/types/booking";
export * from "@/lib/bookingFormatters";

export const BOOKING_STATS: BookingStat[] = [
  { id: "live", label: "Total live streams", value: "1,000", delta: "+12" },
  { id: "video", label: "Total video calls", value: "1,000", delta: "+12" },
  { id: "audio", label: "Total audio calls", value: "1,000", delta: "+12" },
  { id: "bookings", label: "Total bookings", value: "1,000", delta: "+12" },
];

export const INITIAL_CALL_REQUESTS: CallRequest[] = [
  {
    id: "req-priya",
    name: "Priya Sharma",
    initials: "P",
    handle: "@priya.wellness",
    meta: "First-time booking",
    fanSince: "Fan since Aug 2026",
    badge: "First-time booking",
    callType: "Video",
    duration: "30 min",
    dateLabel: "Thu, Oct 8 · 4:00 – 4:30 PM",
    fullDateLabel: "Thu, Oct 8 · 4:00 – 4:30 PM IST",
    price: "₹1,500",
    respondIn: "Respond in 22h",
    slotConflictNote:
      "1 other request for this time · the first one you accept gets the slot",
    message:
      "Excited to chat about my wellness routine — first time booking! I'd love tips on building a morning habit.",
  },
  {
    id: "req-rohan",
    name: "Rohan Mehta",
    initials: "R",
    handle: "@rohan.lifts",
    meta: "Booked 2 calls before",
    fanSince: "Fan since May 2026",
    badge: "Repeat fan",
    callType: "Voice",
    duration: "15 min",
    dateLabel: "Fri, Oct 9 · 11:00 – 11:15 AM",
    fullDateLabel: "Fri, Oct 9 · 11:00 – 11:15 AM IST",
    price: "₹800",
    respondIn: "Respond in 40h",
    message: "Quick fitness Q&A, following up on your last reel.",
  },
];

export const INITIAL_UPCOMING_CALLS: UpcomingCall[] = [
  {
    id: "call-kabir",
    dayTop: "TODAY",
    dayNum: "5",
    isToday: true,
    name: "Kabir Singh",
    initials: "K",
    timeRange: "4:00 – 4:30 PM",
    callType: "Video",
    duration: "30 min",
    price: "₹1,500",
    startsInLabel: "Starts in 2h 15m",
    isoDay: 5,
  },
  {
    id: "call-ananya",
    dayTop: "WED",
    dayNum: "7",
    name: "Ananya Rao",
    initials: "A",
    timeRange: "6:00 – 6:15 PM",
    callType: "Voice",
    duration: "15 min",
    price: "₹800",
    isoDay: 21,
  },
  {
    id: "call-meera",
    dayTop: "SAT",
    dayNum: "10",
    name: "Meera Iyer",
    initials: "M",
    timeRange: "12:00 – 12:30 PM",
    callType: "Video",
    duration: "30 min",
    price: "₹1,500",
    isoDay: 10,
  },
];

export const DECLINE_REASONS = [
  "I'm not available then",
  "Not something I offer",
  "Fully booked this week",
  "Other",
];

export const TIME_OPTIONS = [
  "9:00 AM",
  "9:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
  "4:30 PM",
  "5:00 PM",
  "5:30 PM",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
  "8:30 PM",
  "9:00 PM",
];

export const INITIAL_WEEKLY_AVAILABILITY: DayAvailability[] = [
  {
    day: "Monday",
    enabled: true,
    slots: [
      { id: "mon-1", start: "10:00 AM", end: "1:00 PM" },
      { id: "mon-2", start: "3:00 PM", end: "6:00 PM" },
    ],
  },
  {
    day: "Tuesday",
    enabled: true,
    slots: [
      { id: "tue-1", start: "10:00 AM", end: "1:00 PM" },
      { id: "tue-2", start: "2:00 PM", end: "6:00 PM" },
    ],
  },
  {
    day: "Wednesday",
    enabled: true,
    slots: [{ id: "wed-1", start: "10:00 AM", end: "6:00 PM" }],
  },
  {
    day: "Thursday",
    enabled: true,
    slots: [
      { id: "thu-1", start: "11:00 AM", end: "1:00 PM" },
      { id: "thu-2", start: "2:00 PM", end: "6:00 PM" },
    ],
  },
  {
    day: "Friday",
    enabled: true,
    slots: [{ id: "fri-1", start: "10:00 AM", end: "4:00 PM" }],
  },
  {
    day: "Saturday",
    enabled: true,
    slots: [{ id: "sat-1", start: "11:00 AM", end: "2:00 PM" }],
  },
  {
    day: "Sunday",
    enabled: false,
    slots: [],
  },
];

export const INITIAL_UNAVAILABLE_RANGES: UnavailableRange[] = [
  {
    id: "unavail-1",
    monthLabel: "OCT",
    dayRangeLabel: "15–18",
    startDay: 15,
    endDay: 18,
    note: "Travelling",
  },
];

export const RECOMMENDED_BOOKING_RULES: BookingRules = {
  breakBetweenCalls: "15 min",
  noticeBeforeBooking: "24 hours",
  bookUpTo: "30 days ahead",
};

/**
 * Sample booked calls on Oct 20–22 used in the C27 "Add unavailable days"
 * conflict warning banner.
 */
export const OCTOBER_BOOKED_CONFLICTS: BookedConflict[] = [
  {
    day: 21,
    name: "Ananya Rao",
    detail: "Wed, Oct 21 · 6:00 PM · Voice",
  },
  {
    day: 22,
    name: "Mamaearth",
    detail: "Thu, Oct 22 · 2:00 PM · Video",
  },
];
