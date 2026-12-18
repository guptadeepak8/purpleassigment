export type CallType = "Video" | "Voice";

export type CallWindowState = "upcoming" | "join-open" | "live";

export type BookingsSubView = "intro" | "calls" | "availability";

export type DashboardNavId = "home" | "bookings";

export type NotificationMode = "starting-soon" | "live-now";

export interface CallRequest {
  id: string;
  name: string;
  initials: string;
  handle: string;
  meta: string;
  fanSince: string;
  badge: string;
  callType: CallType;
  duration: string;
  dateLabel: string;
  fullDateLabel: string;
  price: string;
  respondIn: string;
  slotConflictNote?: string;
  message: string;
}

export interface UpcomingCall {
  id: string;
  dayTop: string;
  dayNum: string;
  isToday?: boolean;
  name: string;
  initials: string;
  timeRange: string;
  callType: CallType;
  duration: string;
  price: string;
  startsInLabel?: string;
  isoDay?: number;
}

export interface TimeSlot {
  id: string;
  start: string;
  end: string;
}

export type WeekdayKey =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

export interface DayAvailability {
  day: WeekdayKey;
  enabled: boolean;
  slots: TimeSlot[];
}

export interface UnavailableRange {
  id: string;
  monthLabel: string;
  dayRangeLabel: string;
  startDay: number;
  endDay: number;
  note: string;
}

export interface BookingRules {
  breakBetweenCalls: string;
  noticeBeforeBooking: string;
  bookUpTo: string;
}

export interface BookingStat {
  id: string;
  label: string;
  value: string;
  delta: string;
}

export interface BookedConflict {
  day: number;
  name: string;
  detail: string;
}
