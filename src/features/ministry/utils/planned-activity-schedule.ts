import type { PlannedActivity } from "@/features/ministry/types";
import { durationToHoursMinutes } from "@/features/ministry/utils/hour-display";

function parseClockLabelToMinutes(label: string): number | null {
  const trimmed = label.trim();
  const match = trimmed.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) {
    return null;
  }
  let hours = Number.parseInt(match[1], 10);
  const minutes = Number.parseInt(match[2], 10);
  const meridiem = match[3].toUpperCase();
  if (meridiem === "PM" && hours < 12) {
    hours += 12;
  }
  if (meridiem === "AM" && hours === 12) {
    hours = 0;
  }
  return hours * 60 + minutes;
}

export function calculateScheduledDurationMinutes(
  startTime: string,
  endTime: string,
): number | null {
  const startMinutes = parseClockLabelToMinutes(startTime);
  const endMinutes = parseClockLabelToMinutes(endTime);
  if (startMinutes === null || endMinutes === null) {
    return null;
  }
  const duration = endMinutes - startMinutes;
  if (duration <= 0) {
    return null;
  }
  return duration;
}

export function suggestedDurationFieldsFromPlannedActivity(
  activity?: PlannedActivity,
): { hours: string; minutes: string } {
  if (!activity?.startTime || !activity?.endTime) {
    return { hours: "", minutes: "" };
  }
  const durationMinutes = calculateScheduledDurationMinutes(
    activity.startTime,
    activity.endTime,
  );
  if (!durationMinutes) {
    return { hours: "", minutes: "" };
  }
  return durationToHoursMinutes(durationMinutes);
}