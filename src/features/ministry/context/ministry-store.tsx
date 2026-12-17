import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  type MinistryDataState,
  type MonthlyBibleStudyReport,
} from "@/features/ministry/persistence/ministry-data-types";
import { mergeMinistryDataState } from "@/features/ministry/persistence/ministry-csv";
import {
  initializeMinistryDataState,
  saveMinistryDataState,
} from "@/features/ministry/persistence/ministry-persistence";
import { createStarterMinistryDataState } from "@/features/ministry/persistence/ministry-starter-data";
import type {
  MinistryHourRecord,
  PlannedActivity,
  ReturnVisitContact,
  ReturnVisitEntry,
} from "@/features/ministry/types";
import {
  calculateMonthTotals,
  type MonthHourTotals,
  type YearMonth,
} from "@/features/ministry/utils/hour-display";
import {
  compareActivitiesChronologically,
  isUpcomingPlannedActivity,
} from "@/features/ministry/utils/activity-display";
import {
  countBibleStudiesVisitedInMonth,
  getContactDisplayName,
  matchesReturnVisitSearch,
  recomputeNextFollowUpDate,
  sortVisitsNewestFirst,
} from "@/features/ministry/utils/return-visit-display";
import {
  endOfWeek,
  parseLocalDate,
  startOfWeek,
  toIsoDate,
} from "@/features/ministry/utils/week-utils";

type CreateActivityInput = Omit<PlannedActivity, "id" | "createdAt">;

export type MinistryMonthlyReportView = MonthHourTotals & {
  bibleStudiesCount: number;
};

type ReturnVisitContactInput = Omit<
  ReturnVisitContact,
  "id" | "createdAt" | "updatedAt" | "visits" | "nextFollowUpDate"
>;

type RecordVisitInput = {
  visitedAt: string;
  durationMinutes?: number;
  discussionNotes?: string;
  nextFollowUpDate?: string;
};

type UpdateVisitInput = Partial<
  Omit<ReturnVisitEntry, "id" | "contactId" | "createdAt">
>;

type CreateHourRecordInput = Omit<
  MinistryHourRecord,
  "id" | "createdAt" | "updatedAt"
>;

type MinistryStoreContextValue = {
  isHydrated: boolean;
  hydrationError?: string;
  hourRecords: MinistryHourRecord[];
  activities: PlannedActivity[];
  returnVisitContacts: ReturnVisitContact[];
  monthlyBibleStudyReports: MonthlyBibleStudyReport[];
  getActivity: (id: string) => PlannedActivity | undefined;
  getUpcomingActivities: () => PlannedActivity[];
  getActivitiesForWeek: (weekStart: Date) => PlannedActivity[];
  getActivitiesForDate: (isoDate: string) => PlannedActivity[];
  addActivity: (input: CreateActivityInput) => string;
  updateActivity: (id: string, patch: Partial<PlannedActivity>) => void;
  deleteActivity: (id: string) => void;
  getReportedPlannedActivityIds: () => ReadonlySet<string>;
  getReturnVisitContact: (id: string) => ReturnVisitContact | undefined;
  getActiveBibleStudyCount: () => number;
  listReturnVisitContacts: (options?: {
    bibleStudiesOnly?: boolean;
    search?: string;
  }) => ReturnVisitContact[];
  getUpcomingFollowUps: () => {
    contact: ReturnVisitContact;
    followUpDate: string;
  }[];
  addReturnVisitContact: (input: ReturnVisitContactInput) => string;
  updateReturnVisitContact: (
    id: string,
    patch: Partial<ReturnVisitContactInput>,
  ) => void;
  deleteReturnVisitContact: (id: string) => void;
  setReturnVisitBibleStudy: (id: string, isBibleStudy: boolean) => void;
  recordReturnVisit: (contactId: string, input: RecordVisitInput) => string;
  updateReturnVisitEntry: (
    contactId: string,
    visitId: string,
    patch: UpdateVisitInput,
  ) => void;
  deleteReturnVisitEntry: (contactId: string, visitId: string) => void;
  getHourRecord: (id: string) => MinistryHourRecord | undefined;
  getHourRecordForPlannedActivity: (
    plannedActivityId: string,
  ) => MinistryHourRecord | undefined;
  hasHourRecordForPlannedActivity: (plannedActivityId: string) => boolean;
  getEligiblePlannedActivitiesForHours: () => PlannedActivity[];
  listHourRecords: () => MinistryHourRecord[];
  getMonthHourTotals: (yearMonth: YearMonth) => MonthHourTotals;
  getMonthlyReport: (yearMonth: YearMonth) => MinistryMonthlyReportView;
  setMonthlyBibleStudyReport: (yearMonth: YearMonth, bibleStudiesCount: number) => void;
  getMinistryDataSnapshot: () => MinistryDataState;
  replaceMinistryData: (incoming: MinistryDataState) => Promise<void>;
  mergeMinistryData: (incoming: MinistryDataState) => Promise<void>;
  addHourRecord: (input: CreateHourRecordInput) => string;
  updateHourRecord: (id: string, patch: Partial<CreateHourRecordInput>) => void;
  deleteHourRecord: (id: string) => void;
};

const MinistryStoreContext = createContext<MinistryStoreContextValue | null>(
  null,
);

function compareHourRecordsNewestFirst(
  a: MinistryHourRecord,
  b: MinistryHourRecord,
): number {
  const dateCompare = b.date.localeCompare(a.date);
  if (dateCompare !== 0) {
    return dateCompare;
  }
  return b.updatedAt.localeCompare(a.updatedAt);
}

function isDateInWeek(isoDate: string, weekStart: Date): boolean {
  const date = parseLocalDate(isoDate);
  const start = startOfWeek(weekStart);
  const end = endOfWeek(weekStart);
  return date >= start && date <= end;
}

function withUpdatedContact(
  contact: ReturnVisitContact,
  visits: ReturnVisitEntry[],
): ReturnVisitContact {
  return {
    ...contact,
    visits,
    nextFollowUpDate: recomputeNextFollowUpDate(visits),
    updatedAt: new Date().toISOString(),
  };
}

export function MinistryStoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<MinistryDataState | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);
  const [hydrationError, setHydrationError] = useState<string | undefined>();
  const skipNextPersistRef = useRef(true);
  const persistTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const loaded = await initializeMinistryDataState();
        if (!cancelled) {
          setState(loaded);
          setIsHydrated(true);
        }
      } catch (error) {
        if (!cancelled) {
          setHydrationError(
            error instanceof Error ? error.message : "Failed to load ministry data.",
          );
          setState(createStarterMinistryDataState());
          setIsHydrated(true);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const persistState = useCallback(async (next: MinistryDataState) => {
    await saveMinistryDataState(next);
  }, []);

  useEffect(() => {
    if (!state || !isHydrated) {
      return;
    }
    if (skipNextPersistRef.current) {
      skipNextPersistRef.current = false;
      return;
    }
    if (persistTimeoutRef.current) {
      clearTimeout(persistTimeoutRef.current);
    }
    persistTimeoutRef.current = setTimeout(() => {
      void persistState(state).catch(() => {
        setHydrationError("Changes could not be saved. Your data is still in memory.");
      });
    }, 400);
    return () => {
      if (persistTimeoutRef.current) {
        clearTimeout(persistTimeoutRef.current);
      }
    };
  }, [state, isHydrated, persistState]);

  const updateState = useCallback(
    (updater: (current: MinistryDataState) => MinistryDataState) => {
      setState((current) => {
        if (!current) {
          return current;
        }
        return updater(current);
      });
    },
    [],
  );

  const getActivity = useCallback(
    (id: string) => state?.activities.find((activity) => activity.id === id),
    [state?.activities],
  );

  const getReportedPlannedActivityIds = useCallback((): ReadonlySet<string> => {
    const ids = (state?.hourRecords ?? [])
      .map((record) => record.plannedActivityId)
      .filter((id): id is string => Boolean(id));
    return new Set(ids);
  }, [state?.hourRecords]);

  const getUpcomingActivities = useCallback(() => {
    const reportedIds = getReportedPlannedActivityIds();
    return (state?.activities ?? [])
      .filter((activity) => isUpcomingPlannedActivity(activity, reportedIds))
      .sort(compareActivitiesChronologically);
  }, [state?.activities, getReportedPlannedActivityIds]);

  const getActivitiesForWeek = useCallback(
    (weekStart: Date) => {
      return (state?.activities ?? [])
        .filter((activity) => isDateInWeek(activity.date, weekStart))
        .sort(compareActivitiesChronologically);
    },
    [state?.activities],
  );

  const getActivitiesForDate = useCallback(
    (isoDate: string) => {
      return (state?.activities ?? [])
        .filter((activity) => activity.date === isoDate)
        .sort(compareActivitiesChronologically);
    },
    [state?.activities],
  );

  const addActivity = useCallback((input: CreateActivityInput) => {
    const id = `act-${Date.now()}`;
    const activity: PlannedActivity = {
      ...input,
      id,
      createdAt: new Date().toISOString(),
      invitedParticipantIds: input.invitedParticipantIds ?? [],
    };
    updateState((current) => ({
      ...current,
      activities: [...current.activities, activity],
    }));
    return id;
  }, [updateState]);

  const updateActivity = useCallback(
    (id: string, patch: Partial<PlannedActivity>) => {
      updateState((current) => ({
        ...current,
        activities: current.activities.map((activity) =>
          activity.id === id ? { ...activity, ...patch } : activity,
        ),
      }));
    },
    [updateState],
  );

  const deleteActivity = useCallback((id: string) => {
    updateState((current) => ({
      ...current,
      activities: current.activities.filter((activity) => activity.id !== id),
    }));
  }, [updateState]);

  const getReturnVisitContact = useCallback(
    (id: string) => state?.returnVisitContacts.find((contact) => contact.id === id),
    [state?.returnVisitContacts],
  );

  const getActiveBibleStudyCount = useCallback(() => {
    return (state?.returnVisitContacts ?? []).filter((contact) => contact.isBibleStudy)
      .length;
  }, [state?.returnVisitContacts]);

  const listReturnVisitContacts = useCallback(
    (options?: { bibleStudiesOnly?: boolean; search?: string }) => {
      let items = [...(state?.returnVisitContacts ?? [])];
      if (options?.bibleStudiesOnly) {
        items = items.filter((contact) => contact.isBibleStudy);
      }
      if (options?.search) {
        items = items.filter((contact) =>
          matchesReturnVisitSearch(contact, options.search ?? ""),
        );
      }
      items.sort((a, b) =>
        getContactDisplayName(a).localeCompare(getContactDisplayName(b)),
      );
      return items;
    },
    [state?.returnVisitContacts],
  );

  const getUpcomingFollowUps = useCallback(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const rows = (state?.returnVisitContacts ?? [])
      .map((contact) => {
        const followUpDate = contact.nextFollowUpDate;
        if (!followUpDate) {
          return null;
        }
        const parsed = parseLocalDate(followUpDate);
        if (parsed < today) {
          return null;
        }
        return { contact, followUpDate };
      })
      .filter((row): row is { contact: ReturnVisitContact; followUpDate: string } =>
        Boolean(row),
      );

    rows.sort((a, b) => a.followUpDate.localeCompare(b.followUpDate));
    return rows;
  }, [state?.returnVisitContacts]);

  const addReturnVisitContact = useCallback((input: ReturnVisitContactInput) => {
    const id = `rv-${Date.now()}`;
    const now = new Date().toISOString();
    const contact: ReturnVisitContact = {
      ...input,
      id,
      createdAt: now,
      updatedAt: now,
      visits: [],
    };
    updateState((current) => ({
      ...current,
      returnVisitContacts: [...current.returnVisitContacts, contact],
    }));
    return id;
  }, [updateState]);

  const updateReturnVisitContact = useCallback(
    (id: string, patch: Partial<ReturnVisitContactInput>) => {
      updateState((current) => ({
        ...current,
        returnVisitContacts: current.returnVisitContacts.map((contact) =>
          contact.id === id
            ? {
                ...contact,
                ...patch,
                updatedAt: new Date().toISOString(),
              }
            : contact,
        ),
      }));
    },
    [updateState],
  );

  const deleteReturnVisitContact = useCallback((id: string) => {
    updateState((current) => ({
      ...current,
      returnVisitContacts: current.returnVisitContacts.filter(
        (contact) => contact.id !== id,
      ),
    }));
  }, [updateState]);

  const setReturnVisitBibleStudy = useCallback(
    (id: string, isBibleStudy: boolean) => {
      updateReturnVisitContact(id, { isBibleStudy });
    },
    [updateReturnVisitContact],
  );

  const recordReturnVisit = useCallback(
    (contactId: string, input: RecordVisitInput) => {
      const visitId = `rv-visit-${Date.now()}`;
      const now = new Date().toISOString();
      const entry: ReturnVisitEntry = {
        id: visitId,
        contactId,
        visitedAt: input.visitedAt,
        durationMinutes: input.durationMinutes,
        discussionNotes: input.discussionNotes,
        nextFollowUpDate: input.nextFollowUpDate,
        createdAt: now,
        updatedAt: now,
      };

      updateState((current) => ({
        ...current,
        returnVisitContacts: current.returnVisitContacts.map((contact) => {
          if (contact.id !== contactId) {
            return contact;
          }
          const visits = sortVisitsNewestFirst([...contact.visits, entry]);
          return withUpdatedContact(contact, visits);
        }),
      }));

      return visitId;
    },
    [updateState],
  );

  const updateReturnVisitEntry = useCallback(
    (contactId: string, visitId: string, patch: UpdateVisitInput) => {
      updateState((current) => ({
        ...current,
        returnVisitContacts: current.returnVisitContacts.map((contact) => {
          if (contact.id !== contactId) {
            return contact;
          }
          const visits = contact.visits.map((visit) =>
            visit.id === visitId
              ? {
                  ...visit,
                  ...patch,
                  updatedAt: new Date().toISOString(),
                }
              : visit,
          );
          return withUpdatedContact(contact, visits);
        }),
      }));
    },
    [updateState],
  );

  const deleteReturnVisitEntry = useCallback(
    (contactId: string, visitId: string) => {
      updateState((current) => ({
        ...current,
        returnVisitContacts: current.returnVisitContacts.map((contact) => {
          if (contact.id !== contactId) {
            return contact;
          }
          const visits = contact.visits.filter((visit) => visit.id !== visitId);
          return withUpdatedContact(contact, visits);
        }),
      }));
    },
    [updateState],
  );

  const getHourRecord = useCallback(
    (id: string) => state?.hourRecords.find((record) => record.id === id),
    [state?.hourRecords],
  );

  const getHourRecordForPlannedActivity = useCallback(
    (plannedActivityId: string) =>
      state?.hourRecords.find(
        (record) => record.plannedActivityId === plannedActivityId,
      ),
    [state?.hourRecords],
  );

  const hasHourRecordForPlannedActivity = useCallback(
    (plannedActivityId: string) =>
      (state?.hourRecords ?? []).some(
        (record) => record.plannedActivityId === plannedActivityId,
      ),
    [state?.hourRecords],
  );

  const getEligiblePlannedActivitiesForHours = useCallback(() => {
    const linkedIds = new Set(
      (state?.hourRecords ?? [])
        .map((record) => record.plannedActivityId)
        .filter((id): id is string => Boolean(id)),
    );
    return (state?.activities ?? [])
      .filter((activity) => !linkedIds.has(activity.id))
      .sort(compareActivitiesChronologically);
  }, [state?.activities, state?.hourRecords]);

  const listHourRecords = useCallback(() => {
    return [...(state?.hourRecords ?? [])].sort(compareHourRecordsNewestFirst);
  }, [state?.hourRecords]);

  const getMonthHourTotals = useCallback(
    (yearMonth: YearMonth) =>
      calculateMonthTotals(state?.hourRecords ?? [], yearMonth),
    [state?.hourRecords],
  );

  const getMonthlyReport = useCallback(
    (yearMonth: YearMonth): MinistryMonthlyReportView => {
      const totals = calculateMonthTotals(state?.hourRecords ?? [], yearMonth);
      const derivedCount = countBibleStudiesVisitedInMonth(
        state?.returnVisitContacts ?? [],
        yearMonth,
      );
      const stored = (state?.monthlyBibleStudyReports ?? []).find(
        (report) => report.year === yearMonth.year && report.month === yearMonth.month,
      );
      const bibleStudiesCount = stored?.bibleStudiesCount ?? derivedCount;
      return {
        ...totals,
        bibleStudiesCount,
      };
    },
    [state?.hourRecords, state?.returnVisitContacts, state?.monthlyBibleStudyReports],
  );

  const setMonthlyBibleStudyReport = useCallback(
    (yearMonth: YearMonth, bibleStudiesCount: number) => {
      updateState((current) => {
        const reports = [...current.monthlyBibleStudyReports];
        const index = reports.findIndex(
          (report) => report.year === yearMonth.year && report.month === yearMonth.month,
        );
        const entry: MonthlyBibleStudyReport = {
          year: yearMonth.year,
          month: yearMonth.month,
          bibleStudiesCount,
        };
        if (index >= 0) {
          reports[index] = entry;
        } else {
          reports.push(entry);
        }
        return { ...current, monthlyBibleStudyReports: reports };
      });
    },
    [updateState],
  );

  const getMinistryDataSnapshot = useCallback((): MinistryDataState => {
    if (!state) {
      return createStarterMinistryDataState();
    }
    return state;
  }, [state]);

  const replaceMinistryData = useCallback(
    async (incoming: MinistryDataState) => {
      skipNextPersistRef.current = true;
      setState(incoming);
      await persistState(incoming);
    },
    [persistState],
  );

  const mergeMinistryData = useCallback(
    async (incoming: MinistryDataState) => {
      const merged = state
        ? mergeMinistryDataState(state, incoming)
        : incoming;
      skipNextPersistRef.current = true;
      setState(merged);
      await persistState(merged);
    },
    [persistState, state],
  );

  const addHourRecord = useCallback((input: CreateHourRecordInput) => {
    const id = `hr-${Date.now()}`;
    const now = new Date().toISOString();
    const record: MinistryHourRecord = {
      ...input,
      id,
      createdAt: now,
      updatedAt: now,
    };
    updateState((current) => ({
      ...current,
      hourRecords: [...current.hourRecords, record],
    }));
    return id;
  }, [updateState]);

  const updateHourRecord = useCallback(
    (id: string, patch: Partial<CreateHourRecordInput>) => {
      updateState((current) => ({
        ...current,
        hourRecords: current.hourRecords.map((record) =>
          record.id === id
            ? { ...record, ...patch, updatedAt: new Date().toISOString() }
            : record,
        ),
      }));
    },
    [updateState],
  );

  const deleteHourRecord = useCallback((id: string) => {
    updateState((current) => ({
      ...current,
      hourRecords: current.hourRecords.filter((record) => record.id !== id),
    }));
  }, [updateState]);

  const value = useMemo(
    (): MinistryStoreContextValue => ({
      isHydrated,
      hydrationError,
      hourRecords: state?.hourRecords ?? [],
      activities: state?.activities ?? [],
      returnVisitContacts: state?.returnVisitContacts ?? [],
      monthlyBibleStudyReports: state?.monthlyBibleStudyReports ?? [],
      getActivity,
      getUpcomingActivities,
      getActivitiesForWeek,
      getActivitiesForDate,
      addActivity,
      updateActivity,
      deleteActivity,
      getReportedPlannedActivityIds,
      getReturnVisitContact,
      getActiveBibleStudyCount,
      listReturnVisitContacts,
      getUpcomingFollowUps,
      addReturnVisitContact,
      updateReturnVisitContact,
      deleteReturnVisitContact,
      setReturnVisitBibleStudy,
      recordReturnVisit,
      updateReturnVisitEntry,
      deleteReturnVisitEntry,
      getHourRecord,
      getHourRecordForPlannedActivity,
      hasHourRecordForPlannedActivity,
      getEligiblePlannedActivitiesForHours,
      listHourRecords,
      getMonthHourTotals,
      getMonthlyReport,
      setMonthlyBibleStudyReport,
      getMinistryDataSnapshot,
      replaceMinistryData,
      mergeMinistryData,
      addHourRecord,
      updateHourRecord,
      deleteHourRecord,
    }),
    [
      isHydrated,
      hydrationError,
      state?.hourRecords,
      state?.activities,
      state?.returnVisitContacts,
      state?.monthlyBibleStudyReports,
      getActivity,
      getUpcomingActivities,
      getActivitiesForWeek,
      getActivitiesForDate,
      addActivity,
      updateActivity,
      deleteActivity,
      getReportedPlannedActivityIds,
      getReturnVisitContact,
      getActiveBibleStudyCount,
      listReturnVisitContacts,
      getUpcomingFollowUps,
      addReturnVisitContact,
      updateReturnVisitContact,
      deleteReturnVisitContact,
      setReturnVisitBibleStudy,
      recordReturnVisit,
      updateReturnVisitEntry,
      deleteReturnVisitEntry,
      getHourRecord,
      getHourRecordForPlannedActivity,
      hasHourRecordForPlannedActivity,
      getEligiblePlannedActivitiesForHours,
      listHourRecords,
      getMonthHourTotals,
      getMonthlyReport,
      setMonthlyBibleStudyReport,
      getMinistryDataSnapshot,
      replaceMinistryData,
      mergeMinistryData,
      addHourRecord,
      updateHourRecord,
      deleteHourRecord,
    ],
  );

  return (
    <MinistryStoreContext.Provider value={value}>
      {children}
    </MinistryStoreContext.Provider>
  );
}

export function useMinistryStore(): MinistryStoreContextValue {
  const context = useContext(MinistryStoreContext);
  if (!context) {
    throw new Error("useMinistryStore must be used within MinistryStoreProvider");
  }
  return context;
}

export function todayIsoDate(): string {
  return toIsoDate(new Date());
}