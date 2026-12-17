import { useLocalSearchParams } from "expo-router";

import { HourRecordForm } from "@/features/ministry/components/hour-record-form";

export default function RecordHoursRoute() {
  const { plannedActivityId } = useLocalSearchParams<{
    plannedActivityId?: string;
  }>();
  const initialPlannedActivityId =
    typeof plannedActivityId === "string" ? plannedActivityId : undefined;

  return (
    <HourRecordForm
      mode="create"
      initialPlannedActivityId={initialPlannedActivityId}
    />
  );
}