import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  createStarterMinistryDataState,
} from "@/features/ministry/persistence/ministry-starter-data";
import {
  MINISTRY_DATA_SCHEMA_VERSION,
  type MinistryDataState,
} from "@/features/ministry/persistence/ministry-data-types";

const STORAGE_KEY = "@scheduler-assistant/ministry-data/v1";

function parseStoredState(raw: string): MinistryDataState | null {
  try {
    const parsed = JSON.parse(raw) as MinistryDataState;
    if (parsed.schemaVersion !== MINISTRY_DATA_SCHEMA_VERSION) {
      return null;
    }
    if (!Array.isArray(parsed.activities)) {
      return null;
    }
    if (!Array.isArray(parsed.hourRecords)) {
      return null;
    }
    if (!Array.isArray(parsed.returnVisitContacts)) {
      return null;
    }
    if (!Array.isArray(parsed.monthlyBibleStudyReports)) {
      parsed.monthlyBibleStudyReports = [];
    }
    return parsed;
  } catch {
    return null;
  }
}

export async function loadMinistryDataState(): Promise<MinistryDataState | null> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return null;
  }
  return parseStoredState(raw);
}

export async function saveMinistryDataState(state: MinistryDataState): Promise<void> {
  const payload: MinistryDataState = {
    ...state,
    schemaVersion: MINISTRY_DATA_SCHEMA_VERSION,
  };
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

export async function initializeMinistryDataState(): Promise<MinistryDataState> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (raw) {
    const existing = parseStoredState(raw);
    if (existing) {
      return existing;
    }
    throw new Error(
      "Saved ministry data on this device could not be read. Your existing file was not overwritten.",
    );
  }

  const starter = createStarterMinistryDataState();
  await saveMinistryDataState(starter);
  return starter;
}