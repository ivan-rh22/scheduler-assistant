import { parseLocalDate } from "@/features/schedule/utils/week-utils";

export {
  WEEK_STARTS_ON,
  addWeeks,
  endOfWeek,
  formatWeekRangeLabel,
  isCurrentWeek,
  parseLocalDate,
  startOfWeek,
  toIsoDate,
  toWeekKey,
} from "@/features/schedule/utils/week-utils";

export function getDatesInWeek(weekStart: Date): string[] {
  const dates: string[] = [];
  for (let offset = 0; offset < 7; offset += 1) {
    const day = new Date(weekStart);
    day.setDate(weekStart.getDate() + offset);
    dates.push(
      `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, "0")}-${String(day.getDate()).padStart(2, "0")}`,
    );
  }
  return dates;
}

export function formatPlannerDayLabel(isoDate: string): string {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  }).format(parseLocalDate(isoDate));
}