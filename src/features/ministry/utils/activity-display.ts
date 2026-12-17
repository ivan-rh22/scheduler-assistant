import type { PlannedActivity } from "@/features/ministry/types";
import { parseLocalDate, toIsoDate } from "@/features/schedule/utils/week-utils";

export function getTodayTomorrowIsoDates(now = new Date()): {
  today: string;
  tomorrow: string;
} {
  const todayDate = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
  );
  const tomorrowDate = new Date(todayDate);
  tomorrowDate.setDate(todayDate.getDate() + 1);
  return {
    today: toIsoDate(todayDate),
    tomorrow: toIsoDate(tomorrowDate),
  };
}

export function isDashboardPreviewActivity(
  activity: PlannedActivity,
  reportedActivityIds: ReadonlySet<string>,
  now = new Date(),
): boolean {
  if (reportedActivityIds.has(activity.id)) {
    return false;
  }
  const { today, tomorrow } = getTodayTomorrowIsoDates(now);
  return activity.date === today || activity.date === tomorrow;
}

export function getDashboardPreviewActivities(
  activities: PlannedActivity[],
  reportedActivityIds: ReadonlySet<string>,
  now = new Date(),
): { today: PlannedActivity[]; tomorrow: PlannedActivity[] } {
  const { today, tomorrow } = getTodayTomorrowIsoDates(now);
  const preview = activities
    .filter((activity) =>
      isDashboardPreviewActivity(activity, reportedActivityIds, now),
    )
    .sort(compareActivitiesChronologically);

  return {
    today: preview.filter((activity) => activity.date === today),
    tomorrow: preview.filter((activity) => activity.date === tomorrow),
  };
}

export function formatActivityTimeRange(activity: PlannedActivity): string {
  if (activity.startTime && activity.endTime) {
    return `${activity.startTime} – ${activity.endTime}`;
  }
  if (activity.startTime) {
    return activity.startTime;
  }
  return "";
}

export function formatUpcomingDayLine(isoDate: string): string {
  const date = parseLocalDate(isoDate);
  const weekday = new Intl.DateTimeFormat("en-US", { weekday: "long" }).format(
    date,
  );
  const calendar = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(date);
  return `${weekday} · ${calendar}`;
}

export function isUpcomingPlannedActivity(
  activity: PlannedActivity,
  reportedActivityIds: ReadonlySet<string>,
  now = new Date(),
): boolean {
  if (reportedActivityIds.has(activity.id)) {
    return false;
  }
  const activityDate = parseLocalDate(activity.date);
  const today = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
  );
  return activityDate >= today;
}

export function compareActivitiesChronologically(
  a: PlannedActivity,
  b: PlannedActivity,
): number {
  const dateCompare = a.date.localeCompare(b.date);
  if (dateCompare !== 0) {
    return dateCompare;
  }
  return (a.startTime ?? "").localeCompare(b.startTime ?? "");
}