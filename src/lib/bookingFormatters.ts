import {
  CallRequest,
  DayAvailability,
  TimeSlot,
  UpcomingCall,
  WeekdayKey,
} from "@/types/booking";

const SHORT_DAY_LABEL: Record<WeekdayKey, string> = {
  Monday: "Mon",
  Tuesday: "Tue",
  Wednesday: "Wed",
  Thursday: "Thu",
  Friday: "Fri",
  Saturday: "Sat",
  Sunday: "Sun",
};

const OCT_2026_WEEKDAYS = ["Thu", "Fri", "Sat", "Sun", "Mon", "Tue", "Wed"];

export function formatSlotLabel(slot: TimeSlot): string {
  const startClean =
    slot.start.endsWith("PM") && slot.end.endsWith("PM")
      ? slot.start.replace(" PM", "")
      : slot.start;
  return `${startClean} – ${slot.end}`;
}

export function slotsMatch(a: TimeSlot[], b: TimeSlot[]): boolean {
  if (a.length !== b.length) return false;
  return a.every(
    (slot, idx) => slot.start === b[idx].start && slot.end === b[idx].end
  );
}

export function formatShortDayList(days: WeekdayKey[]): string {
  const names = days.map((day) => SHORT_DAY_LABEL[day]);
  if (names.length <= 1) return names[0] ?? "";
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

export function formatOctDay(day: number): string {
  const dow = OCT_2026_WEEKDAYS[(day - 1) % 7];
  return `${dow}, Oct ${day}`;
}

export function formatDayHoursSummary(day: DayAvailability): string {
  return day.enabled && day.slots.length > 0
    ? day.slots.map(formatSlotLabel).join(", ")
    : "Unavailable";
}

export function createUpcomingCallFromRequest(req: CallRequest): UpcomingCall {
  return {
    id: `call-${req.id}`,
    dayTop: req.dateLabel.slice(0, 3).toUpperCase(),
    dayNum: req.dateLabel.match(/\d+/)?.[0] || "8",
    name: req.name,
    initials: req.initials,
    timeRange: req.dateLabel.split("·")[1]?.trim() || "4:00 – 4:30 PM",
    callType: req.callType,
    duration: req.duration,
    price: req.price,
  };
}
