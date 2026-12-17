import type { MinistryActivityType } from "@/features/ministry/types";

export const ACTIVITY_TYPE_OPTIONS: {
  value: MinistryActivityType;
  label: string;
}[] = [
  { value: "door_to_door", label: "Door-to-door" },
  { value: "public_witnessing", label: "Public witnessing" },
  { value: "letter_writing", label: "Letter writing" },
  { value: "return_visits", label: "Return visits" },
  { value: "special_project", label: "Special project" },
  { value: "other", label: "Other" },
];

export function getActivityTypeLabel(type: MinistryActivityType): string {
  return (
    ACTIVITY_TYPE_OPTIONS.find((option) => option.value === type)?.label ?? type
  );
}