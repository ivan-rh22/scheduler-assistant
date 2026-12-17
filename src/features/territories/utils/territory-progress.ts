import type { TerritoryAddress } from "@/features/territories/types/address";
import { isVisitWorkflowComplete } from "@/features/territories/utils/visit-workflow";

export function getTerritoryAddressProgress(addresses: TerritoryAddress[]): {
  total: number;
  completed: number;
  percentage: number;
  incompleteCount: number;
} {
  const total = addresses.length;
  const completed = addresses.filter((address) =>
    isVisitWorkflowComplete(address),
  ).length;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  return {
    total,
    completed,
    percentage,
    incompleteCount: total - completed,
  };
}