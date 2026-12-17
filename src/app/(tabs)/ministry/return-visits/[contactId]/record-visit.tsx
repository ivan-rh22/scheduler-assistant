import { useLocalSearchParams } from "expo-router";

import { VisitRecordForm } from "@/features/ministry/components/visit-record-form";

export default function RecordVisitRoute() {
  const { contactId } = useLocalSearchParams<{ contactId: string }>();
  const id = typeof contactId === "string" ? contactId : "";

  return <VisitRecordForm contactId={id} mode="create" />;
}