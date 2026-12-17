import { initialPlannedActivities } from "@/features/ministry/data/mock-ministry-data";
import { initialMinistryHourRecords } from "@/features/ministry/data/mock-ministry-hours-data";
import { initialReturnVisitContacts } from "@/features/ministry/data/mock-return-visits-data";
import {
  MINISTRY_DATA_SCHEMA_VERSION,
  type MinistryDataState,
} from "@/features/ministry/persistence/ministry-data-types";
import { countBibleStudiesVisitedInMonth } from "@/features/ministry/utils/return-visit-display";
import { getCurrentYearMonth } from "@/features/ministry/utils/hour-display";

export function createStarterMinistryDataState(): MinistryDataState {
  const returnVisitContacts = structuredClone(initialReturnVisitContacts);
  const currentMonth = getCurrentYearMonth();
  const bibleStudiesCount = countBibleStudiesVisitedInMonth(
    returnVisitContacts,
    currentMonth,
  );

  return {
    schemaVersion: MINISTRY_DATA_SCHEMA_VERSION,
    activities: structuredClone(initialPlannedActivities),
    hourRecords: structuredClone(initialMinistryHourRecords),
    returnVisitContacts,
    monthlyBibleStudyReports:
      bibleStudiesCount > 0
        ? [
            {
              year: currentMonth.year,
              month: currentMonth.month,
              bibleStudiesCount,
            },
          ]
        : [],
  };
}