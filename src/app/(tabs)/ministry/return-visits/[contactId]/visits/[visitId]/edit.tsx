import { useLocalSearchParams } from "expo-router";

import { VisitRecordForm } from "@/features/ministry/components/visit-record-form";

export default function EditVisitRoute() {
  const { contactId, visitId } = useLocalSearchParams<{
    contactId: string;
    visitId: string;
  }>();
  const contact = typeof contactId === "string" ? contactId : "";
  const visit = typeof visitId === "string" ? visitId : "";

  return (
    <VisitRecordForm contactId={contact} visitId={visit} mode="edit" />
  );
}