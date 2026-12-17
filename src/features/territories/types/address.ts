import type { TerritoryCoordinate } from "@/features/territories/types/geo";

export type VisitOutcome =
  | "not_visited"
  | "not_home"
  | "at_home"
  | "letter_sent";

export type DeletionRequestStatus = "pending" | "approved" | "denied";

export type AddressDeletionRequest = {
  status: DeletionRequestStatus;
  explanation: string;
  requestedAt: string;
};

export type VisitHistoryEntry = {
  id: string;
  recordedAt: string;
  outcome: VisitOutcome | "note";
  summary: string;
};

export type TerritoryAddress = {
  id: string;
  territoryId: string;
  streetAddress: string;
  residentName?: string;
  notes?: string;
  coordinate: TerritoryCoordinate;
  visitOutcome: VisitOutcome;
  notHomeAttempts: number;
  visitHistory: VisitHistoryEntry[];
  doNotVisit: boolean;
  differentLanguage?: string;
  deletionRequest?: AddressDeletionRequest;
};