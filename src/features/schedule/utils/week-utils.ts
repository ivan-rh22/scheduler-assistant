/** 0 = Sunday, 1 = Monday. Adjust here for congregation convention. */
export const WEEK_STARTS_ON = 0 as const;

export function parseLocalDate(isoDate: string): Date {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function toIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function startOfWeek(
  date: Date,
  weekStartsOn: number = WEEK_STARTS_ON,
): Date {
  const normalized = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const day = normalized.getDay();
  const diff = (day - weekStartsOn + 7) % 7;
  normalized.setDate(normalized.getDate() - diff);
  return normalized;
}

export function endOfWeek(
  date: Date,
  weekStartsOn: number = WEEK_STARTS_ON,
): Date {
  const start = startOfWeek(date, weekStartsOn);
  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  return end;
}

export function addWeeks(date: Date, weeks: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + weeks * 7);
  return next;
}

export function toWeekKey(date: Date): string {
  return toIsoDate(startOfWeek(date));
}

export function isCurrentWeek(weekStart: Date, now = new Date()): boolean {
  return toWeekKey(weekStart) === toWeekKey(now);
}

const monthDayFormatter = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
});

const yearFormatter = new Intl.DateTimeFormat("en-US", { year: "numeric" });

export function formatWeekRangeLabel(weekStart: Date): string {
  const end = endOfWeek(weekStart);
  const startMonth = monthDayFormatter.format(weekStart);
  const endMonth = monthDayFormatter.format(end);
  const year = yearFormatter.format(end);

  if (weekStart.getMonth() === end.getMonth()) {
    return `${startMonth} – ${end.getDate()}, ${year}`;
  }

  if (weekStart.getFullYear() !== end.getFullYear()) {
    return `${startMonth}, ${weekStart.getFullYear()} – ${endMonth}, ${year}`;
  }

  return `${startMonth} – ${endMonth}, ${year}`;
}

const meetingHeaderFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
});

export function formatMeetingHeaderDate(isoDate: string): string {
  return meetingHeaderFormatter.format(parseLocalDate(isoDate)).toUpperCase();
}

export function formatDaySeparator(isoDate: string): string {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(parseLocalDate(isoDate));
}