import { useLocalSearchParams } from "expo-router";

import { HourRecordForm } from "@/features/ministry/components/hour-record-form";

export default function EditHourRecordRoute() {
  const { recordId } = useLocalSearchParams<{ recordId: string }>();
  const id = typeof recordId === "string" ? recordId : "";

  return <HourRecordForm mode="edit" recordId={id} />;
}