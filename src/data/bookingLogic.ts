import type { DayAvailability, TimeSlot, WeekdayKey } from "@/data/bookingData";

/** Toggle a weekday, adding a sensible default slot when it is re-enabled. */
export function toggleDayAvailability(
  weekly: DayAvailability[],
  day: WeekdayKey,
  createId: () => string
): DayAvailability[] {
  return weekly.map((item) => {
    if (item.day !== day) return item;

    const enabled = !item.enabled;
    return {
      ...item,
      enabled,
      slots:
        enabled && item.slots.length === 0
          ? [{ id: createId(), start: "10:00 AM", end: "4:00 PM" }]
          : item.slots,
    };
  });
}

/** Remove a time slot and disable the day when no slots remain. */
export function removeAvailabilitySlot(
  weekly: DayAvailability[],
  day: WeekdayKey,
  slotId: string
): DayAvailability[] {
  return weekly.map((item) => {
    if (item.day !== day) return item;
    const slots = item.slots.filter((slot) => slot.id !== slotId);
    return {
      ...item,
      slots,
      enabled: slots.length > 0 ? item.enabled : false,
    };
  });
}

/** Copy one weekday's hours to selected weekdays, assigning destination IDs. */
export function copyAvailabilityToDays(
  weekly: DayAvailability[],
  source: DayAvailability,
  targets: WeekdayKey[],
  createId: (day: WeekdayKey, index: number) => string
): DayAvailability[] {
  const targetSet = new Set(targets);
  return weekly.map((item) => {
    if (!targetSet.has(item.day)) return item;
    return {
      ...item,
      enabled: source.enabled,
      slots: source.slots.map((slot, index): TimeSlot => ({
        ...slot,
        id: createId(item.day, index),
      })),
    };
  });
}
