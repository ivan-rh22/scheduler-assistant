import type {
  TerritoryAddress,
  VisitHistoryEntry,
  VisitOutcome,
} from "@/features/territories/types/address";

export const MAX_NOT_HOME_ATTEMPTS = 3;

export function isVisitWorkflowComplete(address: TerritoryAddress): boolean {
  return (
    address.visitOutcome === "at_home" || address.visitOutcome === "letter_sent"
  );
}

export function isAddressNeedsVisit(address: TerritoryAddress): boolean {
  return !isVisitWorkflowComplete(address);
}

export function canRecordVisitOutcome(address: TerritoryAddress): boolean {
  return !isVisitWorkflowComplete(address) && !address.doNotVisit;
}

export function canMarkNotHome(address: TerritoryAddress): boolean {
  return (
    canRecordVisitOutcome(address) &&
    address.notHomeAttempts < MAX_NOT_HOME_ATTEMPTS
  );
}

export function canMarkAtHome(address: TerritoryAddress): boolean {
  return (
    canRecordVisitOutcome(address) &&
    !(
      address.visitOutcome === "not_home" &&
      address.notHomeAttempts >= MAX_NOT_HOME_ATTEMPTS
    )
  );
}

export function canMarkLetterSent(address: TerritoryAddress): boolean {
  return (
    canRecordVisitOutcome(address) &&
    address.visitOutcome === "not_home" &&
    address.notHomeAttempts >= MAX_NOT_HOME_ATTEMPTS
  );
}

export function canApplyVisitAction(
  address: TerritoryAddress,
  action: "not_home" | "at_home" | "letter_sent",
): boolean {
  switch (action) {
    case "not_home":
      return canMarkNotHome(address);
    case "at_home":
      return canMarkAtHome(address);
    case "letter_sent":
      return canMarkLetterSent(address);
  }
}

export function formatVisitOutcome(outcome: VisitOutcome): string {
  switch (outcome) {
    case "not_visited":
      return "Not visited";
    case "not_home":
      return "Not home";
    case "at_home":
      return "At home";
    case "letter_sent":
      return "Letter sent";
  }
}

export function formatVisitCountLabel(address: TerritoryAddress): string {
  if (isVisitWorkflowComplete(address)) {
    return address.visitOutcome === "letter_sent"
      ? "Letter sent"
      : "Visit complete";
  }
  if (address.notHomeAttempts === 0) {
    return "Not visited";
  }
  return `Not home ${address.notHomeAttempts}/${MAX_NOT_HOME_ATTEMPTS}`;
}

export function getNextVisitOutcomeState(
  address: TerritoryAddress,
  action: "not_home" | "at_home" | "letter_sent",
): Pick<TerritoryAddress, "visitOutcome" | "notHomeAttempts"> {
  if (action === "at_home") {
    return { visitOutcome: "at_home", notHomeAttempts: address.notHomeAttempts };
  }
  if (action === "letter_sent") {
    return {
      visitOutcome: "letter_sent",
      notHomeAttempts: address.notHomeAttempts,
    };
  }

  const attempts =
    address.visitOutcome === "not_visited" ? 1 : address.notHomeAttempts + 1;
  return { visitOutcome: "not_home", notHomeAttempts: attempts };
}

export function deriveVisitStateFromHistory(
  history: VisitHistoryEntry[],
): Pick<TerritoryAddress, "visitOutcome" | "notHomeAttempts"> {
  let visitOutcome: VisitOutcome = "not_visited";
  let notHomeAttempts = 0;

  const outcomeEntries = [...history]
    .filter((entry) => entry.outcome !== "note")
    .sort((a, b) => a.recordedAt.localeCompare(b.recordedAt));

  for (const entry of outcomeEntries) {
    if (entry.outcome === "not_home") {
      visitOutcome = "not_home";
      notHomeAttempts += 1;
    } else if (entry.outcome === "at_home") {
      visitOutcome = "at_home";
    } else if (entry.outcome === "letter_sent") {
      visitOutcome = "letter_sent";
    }
  }

  return { visitOutcome, notHomeAttempts };
}

export function visitOutcomePriority(address: TerritoryAddress): number {
  if (address.doNotVisit) {
    return 50;
  }
  if (canMarkLetterSent(address)) {
    return 0;
  }
  if (address.visitOutcome === "not_home") {
    return 10 + (MAX_NOT_HOME_ATTEMPTS - address.notHomeAttempts);
  }
  return 30;
}

export function sortAddressesNeedingVisit(
  addresses: TerritoryAddress[],
): TerritoryAddress[] {
  return [...addresses].sort(
    (a, b) => visitOutcomePriority(a) - visitOutcomePriority(b),
  );
}