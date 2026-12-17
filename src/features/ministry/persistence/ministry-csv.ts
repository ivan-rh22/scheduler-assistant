import {
  MINISTRY_DATA_SCHEMA_VERSION,
  type MinistryDataState,
  type MonthlyBibleStudyReport,
} from "@/features/ministry/persistence/ministry-data-types";
import type {
  MinistryActivityType,
  MinistryHourClassification,
  MinistryHourRecord,
  PlannedActivity,
  ReturnVisitContact,
  ReturnVisitEntry,
} from "@/features/ministry/types";
import {
  recomputeNextFollowUpDate,
  sortVisitsNewestFirst,
} from "@/features/ministry/utils/return-visit-display";

/**
 * Scheduler Assistant ministry export CSV (UTF-8).
 * One file; each row has `format_version`, `record_type`, and `id`.
 * Unused columns are empty. Relationship IDs: `planned_activity_id`, `visit_contact_id`.
 * Dates: `activity_date` / `record_date` as YYYY-MM-DD; `visited_at` as ISO-8601.
 * record_type values: planned_activity, hour_record, return_visit_contact,
 * return_visit_entry, monthly_bible_study_report.
 */
/** CSV layout version (independent from JSON schema version). */
export const MINISTRY_CSV_FORMAT_VERSION = 1;

export const CSV_RECORD_TYPES = [
  "planned_activity",
  "hour_record",
  "return_visit_contact",
  "return_visit_entry",
  "monthly_bible_study_report",
] as const;

export type CsvRecordType = (typeof CSV_RECORD_TYPES)[number];

const COLUMNS = [
  "format_version",
  "record_type",
  "id",
  "title",
  "activity_type",
  "activity_date",
  "start_time",
  "end_time",
  "location",
  "notes",
  "invited_participant_ids",
  "created_at",
  "updated_at",
  "record_date",
  "classification",
  "duration_minutes",
  "ministry_activity_type",
  "description",
  "planned_activity_id",
  "contact_name",
  "address",
  "location_description",
  "phone_number",
  "preferred_language",
  "contact_notes",
  "is_bible_study",
  "next_follow_up_date",
  "visit_contact_id",
  "visited_at",
  "discussion_notes",
  "visit_duration_minutes",
  "visit_next_follow_up_date",
  "report_year",
  "report_month",
  "bible_studies_count",
] as const;

type ColumnName = (typeof COLUMNS)[number];

export interface MinistryCsvParseResult {
  state: MinistryDataState;
  counts: MinistryCsvRecordCounts;
  warnings: string[];
}

export interface MinistryCsvRecordCounts {
  plannedActivities: number;
  hourRecords: number;
  contacts: number;
  visitEntries: number;
  monthlyReports: number;
}

export interface MinistryCsvValidationResult {
  ok: boolean;
  errors: string[];
  preview?: MinistryCsvParseResult;
  counts?: MinistryCsvRecordCounts;
}

function emptyRow(): Record<ColumnName, string> {
  const row = {} as Record<ColumnName, string>;
  for (const col of COLUMNS) {
    row[col] = "";
  }
  return row;
}

export function escapeCsvField(value: string): string {
  if (value.includes('"') || value.includes(",") || value.includes("\n") || value.includes("\r")) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

function parseCsvLine(line: string): string[] {
  const fields: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"') {
        if (line[i + 1] === '"') {
          current += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        current += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      fields.push(current);
      current = "";
    } else {
      current += ch;
    }
  }
  fields.push(current);
  return fields;
}

export function parseCsv(content: string): { headers: string[]; rows: Record<ColumnName, string>[] } {
  const normalized = content.replace(/\r\n/g, "\n").replace(/\r/g, "\n").trim();
  if (!normalized) {
    return { headers: [], rows: [] };
  }

  const lines = normalized.split("\n");
  const headerLine = lines[0] ?? "";
  const headers = parseCsvLine(headerLine);

  const rows: Record<ColumnName, string>[] = [];
  for (let li = 1; li < lines.length; li += 1) {
    const line = lines[li];
    if (!line.trim()) {
      continue;
    }
    const values = parseCsvLine(line);
    const row = emptyRow();
    headers.forEach((h, idx) => {
      const key = h as ColumnName;
      if (COLUMNS.includes(key)) {
        row[key] = values[idx] ?? "";
      }
    });
    rows.push(row);
  }

  return { headers, rows };
}

function rowToCsv(headers: readonly ColumnName[], row: Record<ColumnName, string>): string {
  return headers.map((h) => escapeCsvField(row[h] ?? "")).join(",");
}

function ymdToday(): string {
  return new Date().toISOString().slice(0, 10);
}

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

export function exportMinistryDataCsv(state: MinistryDataState): string {
  const headers = [...COLUMNS] as ColumnName[];
  const headerLine = headers.join(",");
  const dataLines: string[] = [];
  const fv = String(MINISTRY_CSV_FORMAT_VERSION);

  for (const activity of state.activities) {
    const row = emptyRow();
    row.format_version = fv;
    row.record_type = "planned_activity";
    row.id = activity.id;
    row.title = activity.title;
    row.activity_type = activity.activityType;
    row.activity_date = activity.date;
    row.start_time = activity.startTime ?? "";
    row.end_time = activity.endTime ?? "";
    row.location = activity.location ?? "";
    row.notes = activity.notes ?? "";
    row.invited_participant_ids = (activity.invitedParticipantIds ?? []).join("|");
    row.created_at = activity.createdAt;
    dataLines.push(rowToCsv(headers, row));
  }

  for (const record of state.hourRecords) {
    const row = emptyRow();
    row.format_version = fv;
    row.record_type = "hour_record";
    row.id = record.id;
    row.record_date = record.date;
    row.classification = record.classification;
    row.duration_minutes = String(record.durationMinutes);
    row.ministry_activity_type = record.ministryActivityType ?? "";
    row.description = record.description ?? "";
    row.planned_activity_id = record.plannedActivityId ?? "";
    row.created_at = record.createdAt;
    row.updated_at = record.updatedAt;
    dataLines.push(rowToCsv(headers, row));
  }

  for (const contact of state.returnVisitContacts) {
    const row = emptyRow();
    row.format_version = fv;
    row.record_type = "return_visit_contact";
    row.id = contact.id;
    row.contact_name = contact.name ?? "";
    row.address = contact.address ?? "";
    row.location_description = contact.locationDescription ?? "";
    row.phone_number = contact.phoneNumber ?? "";
    row.preferred_language = contact.preferredLanguage ?? "";
    row.contact_notes = contact.notes ?? "";
    row.is_bible_study = contact.isBibleStudy ? "1" : "0";
    row.next_follow_up_date = contact.nextFollowUpDate ?? "";
    row.created_at = contact.createdAt;
    row.updated_at = contact.updatedAt;
    dataLines.push(rowToCsv(headers, row));

    for (const visit of contact.visits) {
      const vRow = emptyRow();
      vRow.format_version = fv;
      vRow.record_type = "return_visit_entry";
      vRow.id = visit.id;
      vRow.visit_contact_id = contact.id;
      vRow.visited_at = visit.visitedAt;
      vRow.visit_duration_minutes =
        visit.durationMinutes != null ? String(visit.durationMinutes) : "";
      vRow.discussion_notes = visit.discussionNotes ?? "";
      vRow.visit_next_follow_up_date = visit.nextFollowUpDate ?? "";
      vRow.created_at = visit.createdAt;
      vRow.updated_at = visit.updatedAt;
      dataLines.push(rowToCsv(headers, vRow));
    }
  }

  for (const report of state.monthlyBibleStudyReports) {
    const row = emptyRow();
    row.format_version = fv;
    row.record_type = "monthly_bible_study_report";
    row.id = `${report.year}-${pad(report.month)}`;
    row.report_year = String(report.year);
    row.report_month = String(report.month);
    row.bible_studies_count = String(report.bibleStudiesCount);
    dataLines.push(rowToCsv(headers, row));
  }

  return [headerLine, ...dataLines].join("\n");
}

export function exportMinistryDataFilename(): string {
  return `scheduler-assistant-ministry-${ymdToday()}.csv`;
}

function parseIntField(
  value: string,
  label: string,
  errors: string[],
  rowNum: number,
): number | null {
  if (!value.trim()) {
    return null;
  }
  const n = parseInt(value, 10);
  if (Number.isNaN(n)) {
    errors.push(`Row ${rowNum}: invalid integer for ${label}`);
    return null;
  }
  return n;
}

function isoNow(): string {
  return new Date().toISOString();
}

export function validateAndParseMinistryCsv(content: string): MinistryCsvValidationResult {
  const errors: string[] = [];
  const { headers, rows } = parseCsv(content);

  if (headers.length === 0) {
    return { ok: false, errors: ["File is empty or missing a header row."] };
  }

  const requiredHeaders = ["format_version", "record_type", "id"];
  for (const h of requiredHeaders) {
    if (!headers.includes(h)) {
      errors.push(`Missing required column: ${h}`);
    }
  }
  if (errors.length > 0) {
    return { ok: false, errors };
  }

  if (rows.length === 0) {
    return { ok: false, errors: ["No data rows found."] };
  }

  const formatVersions = new Set(
    rows.map((r) => r.format_version).filter((v) => v.trim() !== ""),
  );
  if (formatVersions.size !== 1) {
    errors.push("All rows must use the same format_version.");
  } else {
    const fv = Number([...formatVersions][0]);
    if (fv !== MINISTRY_CSV_FORMAT_VERSION) {
      errors.push(
        `Unsupported format_version ${fv}. This app supports version ${MINISTRY_CSV_FORMAT_VERSION}.`,
      );
    }
  }

  const activities: PlannedActivity[] = [];
  const hourRecords: MinistryHourRecord[] = [];
  const contactsById = new Map<string, ReturnVisitContact>();
  const visitEntries: { contactId: string; entry: ReturnVisitEntry }[] = [];
  const monthlyReports: MonthlyBibleStudyReport[] = [];

  const idsByType = new Map<string, Set<string>>();

  function trackId(type: string, id: string, rowNum: number) {
    if (!id.trim()) {
      errors.push(`Row ${rowNum}: missing id`);
      return;
    }
    let set = idsByType.get(type);
    if (!set) {
      set = new Set();
      idsByType.set(type, set);
    }
    if (set.has(id)) {
      errors.push(`Row ${rowNum}: duplicate ${type} id "${id}"`);
    }
    set.add(id);
  }

  rows.forEach((row, index) => {
    const rowNum = index + 2;
    const recordType = row.record_type as CsvRecordType;
    if (!CSV_RECORD_TYPES.includes(recordType)) {
      errors.push(`Row ${rowNum}: unknown record_type "${row.record_type}"`);
      return;
    }

    trackId(recordType, row.id, rowNum);

    switch (recordType) {
      case "planned_activity": {
        if (!row.activity_date) {
          errors.push(`Row ${rowNum}: planned_activity requires activity_date`);
        }
        if (!row.title) {
          errors.push(`Row ${rowNum}: planned_activity requires title`);
        }
        activities.push({
          id: row.id,
          title: row.title,
          activityType: row.activity_type as MinistryActivityType,
          date: row.activity_date,
          startTime: row.start_time || undefined,
          endTime: row.end_time || undefined,
          location: row.location || undefined,
          notes: row.notes || undefined,
          createdAt: row.created_at || isoNow(),
          invitedParticipantIds: row.invited_participant_ids
            ? row.invited_participant_ids.split("|").filter(Boolean)
            : undefined,
        });
        break;
      }
      case "hour_record": {
        if (!row.record_date) {
          errors.push(`Row ${rowNum}: hour_record requires record_date`);
        }
        const duration = parseIntField(row.duration_minutes, "duration_minutes", errors, rowNum);
        if (duration == null) {
          errors.push(`Row ${rowNum}: hour_record requires duration_minutes`);
        }
        const classification = row.classification as MinistryHourClassification;
        if (classification !== "service" && classification !== "credit") {
          errors.push(`Row ${rowNum}: invalid classification`);
        }
        hourRecords.push({
          id: row.id,
          date: row.record_date,
          classification,
          durationMinutes: duration ?? 0,
          ministryActivityType: (row.ministry_activity_type || undefined) as
            | MinistryActivityType
            | undefined,
          description: row.description || undefined,
          plannedActivityId: row.planned_activity_id || undefined,
          createdAt: row.created_at || isoNow(),
          updatedAt: row.updated_at || row.created_at || isoNow(),
        });
        break;
      }
      case "return_visit_contact": {
        if (!row.contact_name) {
          errors.push(`Row ${rowNum}: return_visit_contact requires contact_name`);
        }
        contactsById.set(row.id, {
          id: row.id,
          name: row.contact_name,
          address: row.address || undefined,
          locationDescription: row.location_description || undefined,
          phoneNumber: row.phone_number || undefined,
          preferredLanguage: row.preferred_language || undefined,
          notes: row.contact_notes || undefined,
          isBibleStudy: row.is_bible_study === "1" || row.is_bible_study.toLowerCase() === "true",
          nextFollowUpDate: row.next_follow_up_date || undefined,
          createdAt: row.created_at || isoNow(),
          updatedAt: row.updated_at || row.created_at || isoNow(),
          visits: [],
        });
        break;
      }
      case "return_visit_entry": {
        if (!row.visit_contact_id) {
          errors.push(`Row ${rowNum}: return_visit_entry requires visit_contact_id`);
        }
        if (!row.visited_at) {
          errors.push(`Row ${rowNum}: return_visit_entry requires visited_at`);
        }
        const duration = parseIntField(
          row.visit_duration_minutes,
          "visit_duration_minutes",
          errors,
          rowNum,
        );
        const now = isoNow();
        visitEntries.push({
          contactId: row.visit_contact_id,
          entry: {
            id: row.id,
            contactId: row.visit_contact_id,
            visitedAt: row.visited_at,
            durationMinutes: duration ?? undefined,
            discussionNotes: row.discussion_notes || undefined,
            nextFollowUpDate: row.visit_next_follow_up_date || undefined,
            createdAt: row.created_at || now,
            updatedAt: row.updated_at || row.created_at || now,
          },
        });
        break;
      }
      case "monthly_bible_study_report": {
        const year = parseIntField(row.report_year, "report_year", errors, rowNum);
        const month = parseIntField(row.report_month, "report_month", errors, rowNum);
        const count = parseIntField(row.bible_studies_count, "bible_studies_count", errors, rowNum);
        if (year == null || month == null || count == null) {
          errors.push(`Row ${rowNum}: monthly_bible_study_report requires year, month, and count`);
        } else if (month < 1 || month > 12) {
          errors.push(`Row ${rowNum}: report_month must be 1–12`);
        } else {
          monthlyReports.push({
            year,
            month,
            bibleStudiesCount: count,
          });
        }
        break;
      }
      default:
        break;
    }
  });

  for (const { contactId, entry } of visitEntries) {
    if (!contactsById.has(contactId)) {
      errors.push(`Visit "${entry.id}" references unknown contact id "${contactId}"`);
    }
  }

  const activityIds = new Set(activities.map((a) => a.id));
  for (const hr of hourRecords) {
    if (hr.plannedActivityId && !activityIds.has(hr.plannedActivityId)) {
      errors.push(
        `Hour record "${hr.id}" references unknown planned_activity_id "${hr.plannedActivityId}"`,
      );
    }
  }

  for (const { contactId, entry } of visitEntries) {
    const contact = contactsById.get(contactId);
    if (contact) {
      contact.visits.push(entry);
    }
  }

  for (const contact of contactsById.values()) {
    contact.visits = sortVisitsNewestFirst(contact.visits);
    contact.nextFollowUpDate = recomputeNextFollowUpDate(contact.visits);
  }

  const counts: MinistryCsvRecordCounts = {
    plannedActivities: activities.length,
    hourRecords: hourRecords.length,
    contacts: contactsById.size,
    visitEntries: visitEntries.length,
    monthlyReports: monthlyReports.length,
  };

  if (errors.length > 0) {
    return { ok: false, errors, counts };
  }

  const state: MinistryDataState = {
    schemaVersion: MINISTRY_DATA_SCHEMA_VERSION,
    activities,
    hourRecords,
    returnVisitContacts: [...contactsById.values()],
    monthlyBibleStudyReports: monthlyReports,
  };

  return {
    ok: true,
    errors: [],
    preview: { state, counts, warnings: [] },
    counts,
  };
}

export function mergeMinistryDataState(
  current: MinistryDataState,
  incoming: MinistryDataState,
): MinistryDataState {
  const activityIds = new Set(current.activities.map((a) => a.id));
  const hourIds = new Set(current.hourRecords.map((h) => h.id));
  const visitIds = new Set<string>();
  for (const c of current.returnVisitContacts) {
    for (const v of c.visits) {
      visitIds.add(v.id);
    }
  }

  const reportKeys = new Set(
    current.monthlyBibleStudyReports.map((r) => `${r.year}-${r.month}`),
  );

  const activities = [...current.activities];
  for (const a of incoming.activities) {
    if (!activityIds.has(a.id)) {
      activities.push(a);
      activityIds.add(a.id);
    }
  }

  const hourRecords = [...current.hourRecords];
  for (const h of incoming.hourRecords) {
    if (!hourIds.has(h.id)) {
      hourRecords.push(h);
      hourIds.add(h.id);
    }
  }

  const contacts = current.returnVisitContacts.map((c) => ({
    ...c,
    visits: [...c.visits],
  }));
  const contactMap = new Map(contacts.map((c) => [c.id, c]));

  for (const inc of incoming.returnVisitContacts) {
    let existing = contactMap.get(inc.id);
    if (!existing) {
      existing = { ...inc, visits: [] };
      contacts.push(existing);
      contactMap.set(inc.id, existing);
    }
    for (const visit of inc.visits) {
      if (!visitIds.has(visit.id)) {
        existing.visits.push(visit);
        visitIds.add(visit.id);
      }
    }
  }

  const monthlyBibleStudyReports = [...current.monthlyBibleStudyReports];
  for (const r of incoming.monthlyBibleStudyReports) {
    const key = `${r.year}-${r.month}`;
    if (!reportKeys.has(key)) {
      monthlyBibleStudyReports.push(r);
      reportKeys.add(key);
    }
  }

  return {
    schemaVersion: current.schemaVersion,
    activities,
    hourRecords,
    returnVisitContacts: contacts,
    monthlyBibleStudyReports,
  };
}