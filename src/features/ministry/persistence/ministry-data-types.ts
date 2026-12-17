import type {
  MinistryHourRecord,
  PlannedActivity,
  ReturnVisitContact,
} from "@/features/ministry/types";

export const MINISTRY_DATA_SCHEMA_VERSION = 1 as const;

export type MonthlyBibleStudyReport = {
  year: number;
  month: number;
  bibleStudiesCount: number;
};

export type MinistryDataState = {
  schemaVersion: typeof MINISTRY_DATA_SCHEMA_VERSION;
  activities: PlannedActivity[];
  hourRecords: MinistryHourRecord[];
  returnVisitContacts: ReturnVisitContact[];
  monthlyBibleStudyReports: MonthlyBibleStudyReport[];
};

export function createEmptyMinistryDataState(): MinistryDataState {
  return {
    schemaVersion: MINISTRY_DATA_SCHEMA_VERSION,
    activities: [],
    hourRecords: [],
    returnVisitContacts: [],
    monthlyBibleStudyReports: [],
  };
}