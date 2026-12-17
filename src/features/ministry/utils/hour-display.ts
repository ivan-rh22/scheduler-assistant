import type {
  MinistryActivityType,
  MinistryHourClassification,
  MinistryHourRecord,
} from "@/features/ministry/types";

export type YearMonth = {
  year: number;
  month: number;
};

export function getYearMonthFromDate(isoDate: string): YearMonth {
  const [year, month] = isoDate.split("-").map((part) => Number.parseInt(part, 10));
  return { year, month };
}

export function getCurrentYearMonth(now = new Date()): YearMonth {
  return { year: now.getFullYear(), month: now.getMonth() + 1 };
}

export function isSameYearMonth(a: YearMonth, b: YearMonth): boolean {
  return a.year === b.year && a.month === b.month;
}

export function toYearMonthKey({ year, month }: YearMonth): string {
  return `${year}-${String(month).padStart(2, "0")}`;
}

export function formatYearMonthLabel({ year, month }: YearMonth): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
  }).format(new Date(year, month - 1, 1));
}

export function shiftYearMonth(
  { year, month }: YearMonth,
  deltaMonths: number,
): YearMonth {
  const date = new Date(year, month - 1 + deltaMonths, 1);
  return { year: date.getFullYear(), month: date.getMonth() + 1 };
}

export function isRecordInMonth(
  record: MinistryHourRecord,
  yearMonth: YearMonth,
): boolean {
  return record.date.startsWith(toYearMonthKey(yearMonth));
}

export function sumMinutesForClassification(
  records: MinistryHourRecord[],
  classification: MinistryHourClassification,
): number {
  return records
    .filter((record) => record.classification === classification)
    .reduce((total, record) => total + record.durationMinutes, 0);
}

export type MonthHourTotals = {
  serviceMinutes: number;
  creditMinutes: number;
  totalMinutes: number;
};

export function calculateMonthTotals(
  records: MinistryHourRecord[],
  yearMonth: YearMonth,
): MonthHourTotals {
  const monthRecords = records.filter((record) =>
    isRecordInMonth(record, yearMonth),
  );
  const serviceMinutes = sumMinutesForClassification(monthRecords, "service");
  const creditMinutes = sumMinutesForClassification(monthRecords, "credit");
  return {
    serviceMinutes,
    creditMinutes,
    totalMinutes: serviceMinutes + creditMinutes,
  };
}

export function formatDurationMinutes(totalMinutes: number): string {
  if (totalMinutes <= 0) {
    return "0 min";
  }
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours === 0) {
    return `${minutes} min`;
  }
  if (minutes === 0) {
    return `${hours} hr${hours === 1 ? "" : "s"}`;
  }
  return `${hours}h ${minutes}m`;
}

export function formatClassificationLabel(
  classification: MinistryHourClassification,
): string {
  return classification === "service" ? "Service" : "Credit";
}

export function parseHoursMinutesInput(
  hoursText: string,
  minutesText: string,
): { valid: boolean; durationMinutes?: number; message?: string } {
  const hours = hoursText.trim() === "" ? 0 : Number.parseInt(hoursText, 10);
  const minutes = minutesText.trim() === "" ? 0 : Number.parseInt(minutesText, 10);

  if (Number.isNaN(hours) || Number.isNaN(minutes)) {
    return { valid: false, message: "Enter whole numbers for hours and minutes." };
  }
  if (hours < 0 || minutes < 0) {
    return { valid: false, message: "Time cannot be negative." };
  }
  if (minutes >= 60) {
    return { valid: false, message: "Minutes must be less than 60." };
  }
  const durationMinutes = hours * 60 + minutes;
  if (durationMinutes <= 0) {
    return {
      valid: false,
      message: "Enter at least some time (minutes can be used without hours).",
    };
  }
  return { valid: true, durationMinutes };
}

export function durationToHoursMinutes(durationMinutes: number): {
  hours: string;
  minutes: string;
} {
  const hours = Math.floor(durationMinutes / 60);
  const minutes = durationMinutes % 60;
  return { hours: String(hours), minutes: String(minutes) };
}

export function suggestedClassificationForActivityType(
  activityType: MinistryActivityType | undefined,
): MinistryHourClassification {
  return activityType === "special_project" ? "credit" : "service";
}