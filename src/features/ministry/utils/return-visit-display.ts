import type { ReturnVisitContact, ReturnVisitEntry } from "@/features/ministry/types";
import {
  toYearMonthKey,
  type YearMonth,
} from "@/features/ministry/utils/hour-display";
import { toIsoDate } from "@/features/ministry/utils/week-utils";
import { parseLocalDate } from "@/features/schedule/utils/week-utils";

export function isVisitInMonth(
  visitedAt: string,
  yearMonth: YearMonth,
): boolean {
  const isoDate = toIsoDate(new Date(visitedAt));
  return isoDate.startsWith(toYearMonthKey(yearMonth));
}

/** Bible-study contacts with at least one visit recorded in the month (any number of visits counts once). */
export function countBibleStudiesVisitedInMonth(
  contacts: ReturnVisitContact[],
  yearMonth: YearMonth,
): number {
  return contacts.filter((contact) => {
    if (!contact.isBibleStudy) {
      return false;
    }
    return contact.visits.some((visit) =>
      isVisitInMonth(visit.visitedAt, yearMonth),
    );
  }).length;
}

export function sortVisitsNewestFirst(visits: ReturnVisitEntry[]): ReturnVisitEntry[] {
  return [...visits].sort(
    (a, b) =>
      new Date(b.visitedAt).getTime() - new Date(a.visitedAt).getTime(),
  );
}

export function getLatestVisit(
  contact: ReturnVisitContact,
): ReturnVisitEntry | undefined {
  return sortVisitsNewestFirst(contact.visits)[0];
}

export function getLastVisitedAt(contact: ReturnVisitContact): string | undefined {
  return getLatestVisit(contact)?.visitedAt;
}

export function formatVisitedDate(isoDateTime: string): string {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(isoDateTime));
}

export function formatVisitedTime(isoDateTime: string): string {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(isoDateTime));
}

export function formatFollowUpDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(parseLocalDate(isoDate));
}

export function getConversationPreview(contact: ReturnVisitContact): string {
  const latest = getLatestVisit(contact);
  const fromVisit = latest?.discussionNotes?.trim();
  if (fromVisit) {
    return fromVisit;
  }
  const notes = contact.notes?.trim();
  if (notes) {
    return notes;
  }
  return "No conversation notes yet.";
}

export function getContactDisplayName(contact: ReturnVisitContact): string {
  if (contact.name?.trim()) {
    return contact.name.trim();
  }
  if (contact.address?.trim()) {
    return contact.address.trim();
  }
  if (contact.locationDescription?.trim()) {
    return contact.locationDescription.trim();
  }
  return "Unnamed contact";
}

export function getContactLocationLine(contact: ReturnVisitContact): string | undefined {
  if (contact.address?.trim()) {
    return contact.address.trim();
  }
  if (contact.locationDescription?.trim()) {
    return contact.locationDescription.trim();
  }
  return undefined;
}

export function matchesReturnVisitSearch(
  contact: ReturnVisitContact,
  query: string,
): boolean {
  const q = query.trim().toLowerCase();
  if (!q) {
    return true;
  }
  const haystack = [
    contact.name,
    contact.address,
    contact.locationDescription,
    contact.phoneNumber,
    contact.notes,
    getConversationPreview(contact),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  return haystack.includes(q);
}

export function recomputeNextFollowUpDate(
  visits: ReturnVisitEntry[],
): string | undefined {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcoming = visits
    .map((visit) => visit.nextFollowUpDate)
    .filter((value): value is string => Boolean(value))
    .filter((isoDate) => parseLocalDate(isoDate) >= today)
    .sort();

  return upcoming[0];
}

export function combineVisitDateTime(dateIso: string, timeLabel: string): string {
  const trimmed = timeLabel.trim();
  const date = parseLocalDate(dateIso);

  if (!trimmed) {
    date.setHours(12, 0, 0, 0);
    return date.toISOString();
  }

  const match = trimmed.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (match) {
    let hours = Number.parseInt(match[1], 10);
    const minutes = Number.parseInt(match[2], 10);
    const meridiem = match[3].toUpperCase();
    if (meridiem === "PM" && hours < 12) {
      hours += 12;
    }
    if (meridiem === "AM" && hours === 12) {
      hours = 0;
    }
    date.setHours(hours, minutes, 0, 0);
    return date.toISOString();
  }

  const hourOnly = trimmed.match(/^(\d{1,2})\s*(AM|PM)$/i);
  if (hourOnly) {
    let hours = Number.parseInt(hourOnly[1], 10);
    const meridiem = hourOnly[2].toUpperCase();
    if (meridiem === "PM" && hours < 12) {
      hours += 12;
    }
    if (meridiem === "AM" && hours === 12) {
      hours = 0;
    }
    date.setHours(hours, 0, 0, 0);
    return date.toISOString();
  }

  date.setHours(12, 0, 0, 0);
  return date.toISOString();
}

export function defaultVisitTimeLabel(now = new Date()): string {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
  }).format(now);
}