import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

import {
  initialAddressesByTerritory,
  initialTerritories,
} from "@/features/territories/data/mock-territories-data";
import type {
  AddressDeletionRequest,
  TerritoryAddress,
  VisitHistoryEntry,
  VisitOutcome,
} from "@/features/territories/types/address";
import type { Territory } from "@/features/territories/types/territory";
import { getTerritoryAddressProgress } from "@/features/territories/utils/territory-progress";
import {
  canApplyVisitAction,
  deriveVisitStateFromHistory,
  getNextVisitOutcomeState,
  isVisitWorkflowComplete,
} from "@/features/territories/utils/visit-workflow";

type TerritoriesStoreContextValue = {
  territories: Territory[];
  getTerritory: (territoryId: string) => Territory | undefined;
  getAddresses: (territoryId: string) => TerritoryAddress[];
  getAddress: (
    territoryId: string,
    addressId: string,
  ) => TerritoryAddress | undefined;
  updateAddress: (
    territoryId: string,
    addressId: string,
    patch: Partial<TerritoryAddress>,
  ) => void;
  addAddress: (
    territoryId: string,
    address: Omit<TerritoryAddress, "id" | "territoryId">,
  ) => string;
  recordVisitOutcome: (
    territoryId: string,
    addressId: string,
    action: "not_home" | "at_home" | "letter_sent",
  ) => boolean;
  deleteVisitHistoryEntry: (
    territoryId: string,
    addressId: string,
    entryId: string,
  ) => void;
  requestAddressDeletion: (
    territoryId: string,
    addressId: string,
    explanation: string,
  ) => boolean;
  reviewDeletionRequest: (
    territoryId: string,
    addressId: string,
    decision: "approved" | "denied",
  ) => void;
  canTurnInTerritory: (territoryId: string) => {
    allowed: boolean;
    incompleteCount: number;
  };
  turnInTerritory: (territoryId: string) => boolean;
};

const TerritoriesStoreContext =
  createContext<TerritoriesStoreContextValue | null>(null);

function cloneInitialState() {
  return {
    territories: structuredClone(initialTerritories),
    addressesByTerritory: structuredClone(initialAddressesByTerritory),
  };
}

function createHistoryEntry(
  outcome: VisitOutcome | "note",
  summary: string,
): VisitHistoryEntry {
  return {
    id: `vh-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    recordedAt: new Date().toISOString(),
    outcome,
    summary,
  };
}

function addressBlocksTurnIn(address: TerritoryAddress): boolean {
  if (address.doNotVisit) {
    return false;
  }
  return !isVisitWorkflowComplete(address);
}

export function TerritoriesStoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(cloneInitialState);

  const getTerritory = useCallback(
    (territoryId: string) =>
      state.territories.find((territory) => territory.id === territoryId),
    [state.territories],
  );

  const getAddresses = useCallback(
    (territoryId: string) => state.addressesByTerritory[territoryId] ?? [],
    [state.addressesByTerritory],
  );

  const getAddress = useCallback(
    (territoryId: string, addressId: string) =>
      getAddresses(territoryId).find((address) => address.id === addressId),
    [getAddresses],
  );

  const updateAddress = useCallback(
    (
      territoryId: string,
      addressId: string,
      patch: Partial<TerritoryAddress>,
    ) => {
      setState((current) => {
        const list = current.addressesByTerritory[territoryId];
        if (!list) {
          return current;
        }
        return {
          ...current,
          addressesByTerritory: {
            ...current.addressesByTerritory,
            [territoryId]: list.map((address) =>
              address.id === addressId ? { ...address, ...patch } : address,
            ),
          },
        };
      });
    },
    [],
  );

  const addAddress = useCallback(
    (
      territoryId: string,
      address: Omit<TerritoryAddress, "id" | "territoryId">,
    ) => {
      const id = `addr-${territoryId}-${Date.now()}`;
      setState((current) => ({
        ...current,
        addressesByTerritory: {
          ...current.addressesByTerritory,
          [territoryId]: [
            ...(current.addressesByTerritory[territoryId] ?? []),
            { ...address, id, territoryId },
          ],
        },
      }));
      return id;
    },
    [],
  );

  const recordVisitOutcome = useCallback(
    (
      territoryId: string,
      addressId: string,
      action: "not_home" | "at_home" | "letter_sent",
    ): boolean => {
      const address = getAddress(territoryId, addressId);
      if (!address || !canApplyVisitAction(address, action)) {
        return false;
      }

      const next = getNextVisitOutcomeState(address, action);
      const summary =
        action === "at_home"
          ? "Marked at home."
          : action === "letter_sent"
            ? "Letter sent."
            : `No answer (${next.notHomeAttempts}).`;

      const historyOutcome: VisitOutcome | "note" =
        action === "not_home" ? "not_home" : next.visitOutcome;

      updateAddress(territoryId, addressId, {
        ...next,
        visitHistory: [
          ...address.visitHistory,
          createHistoryEntry(historyOutcome, summary),
        ],
      });
      return true;
    },
    [getAddress, updateAddress],
  );

  const deleteVisitHistoryEntry = useCallback(
    (territoryId: string, addressId: string, entryId: string) => {
      const address = getAddress(territoryId, addressId);
      if (!address) {
        return;
      }

      const removed = address.visitHistory.find((entry) => entry.id === entryId);
      const visitHistory = address.visitHistory.filter(
        (entry) => entry.id !== entryId,
      );

      if (!removed || removed.outcome === "note") {
        updateAddress(territoryId, addressId, { visitHistory });
        return;
      }

      updateAddress(territoryId, addressId, {
        visitHistory,
        ...deriveVisitStateFromHistory(visitHistory),
      });
    },
    [getAddress, updateAddress],
  );

  const requestAddressDeletion = useCallback(
    (territoryId: string, addressId: string, explanation: string) => {
      const trimmed = explanation.trim();
      if (!trimmed) {
        return false;
      }

      const request: AddressDeletionRequest = {
        status: "pending",
        explanation: trimmed,
        requestedAt: new Date().toISOString(),
      };

      updateAddress(territoryId, addressId, {
        deletionRequest: request,
        notes: trimmed,
        visitHistory: [
          ...(getAddress(territoryId, addressId)?.visitHistory ?? []),
          createHistoryEntry("note", "Deletion requested (pending review)."),
        ],
      });
      return true;
    },
    [getAddress, updateAddress],
  );

  const reviewDeletionRequest = useCallback(
    (
      territoryId: string,
      addressId: string,
      decision: "approved" | "denied",
    ) => {
      if (decision === "approved") {
        setState((current) => ({
          ...current,
          addressesByTerritory: {
            ...current.addressesByTerritory,
            [territoryId]: (current.addressesByTerritory[territoryId] ?? []).filter(
              (address) => address.id !== addressId,
            ),
          },
        }));
        return;
      }

      const address = getAddress(territoryId, addressId);
      if (!address?.deletionRequest) {
        return;
      }

      updateAddress(territoryId, addressId, {
        deletionRequest: {
          ...address.deletionRequest,
          status: "denied",
        },
        visitHistory: [
          ...address.visitHistory,
          createHistoryEntry("note", "Deletion request denied (demo)."),
        ],
      });
    },
    [getAddress, updateAddress],
  );

  const canTurnInTerritory = useCallback(
    (territoryId: string) => {
      const addresses = getAddresses(territoryId);
      const incompleteCount = addresses.filter((address) =>
        addressBlocksTurnIn(address),
      ).length;
      return { allowed: incompleteCount === 0, incompleteCount };
    },
    [getAddresses],
  );

  const turnInTerritory = useCallback(
    (territoryId: string) => {
      const { allowed } = canTurnInTerritory(territoryId);
      if (!allowed) {
        return false;
      }

      setState((current) => ({
        ...current,
        territories: current.territories.map((territory) =>
          territory.id === territoryId
            ? {
                ...territory,
                checkoutStatus: "turned_in",
                turnedInAt: new Date().toISOString().slice(0, 10),
              }
            : territory,
        ),
      }));
      return true;
    },
    [canTurnInTerritory],
  );

  const value = useMemo(
    (): TerritoriesStoreContextValue => ({
      territories: state.territories,
      getTerritory,
      getAddresses,
      getAddress,
      updateAddress,
      addAddress,
      recordVisitOutcome,
      deleteVisitHistoryEntry,
      requestAddressDeletion,
      reviewDeletionRequest,
      canTurnInTerritory,
      turnInTerritory,
    }),
    [
      state.territories,
      getTerritory,
      getAddresses,
      getAddress,
      updateAddress,
      addAddress,
      recordVisitOutcome,
      deleteVisitHistoryEntry,
      requestAddressDeletion,
      reviewDeletionRequest,
      canTurnInTerritory,
      turnInTerritory,
    ],
  );

  return (
    <TerritoriesStoreContext.Provider value={value}>
      {children}
    </TerritoriesStoreContext.Provider>
  );
}

export function useTerritoriesStore(): TerritoriesStoreContextValue {
  const context = useContext(TerritoriesStoreContext);
  if (!context) {
    throw new Error("useTerritoriesStore must be used within TerritoriesStoreProvider");
  }
  return context;
}

export function useTerritoryProgress(territoryId: string) {
  const { getAddresses } = useTerritoriesStore();
  return getTerritoryAddressProgress(getAddresses(territoryId));
}