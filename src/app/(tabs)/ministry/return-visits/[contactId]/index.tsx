import { useLocalSearchParams } from "expo-router";

import { ReturnVisitDetailsScreen } from "@/features/ministry/components/return-visit-details-screen";

export default function ReturnVisitDetailsRoute() {
  const { contactId } = useLocalSearchParams<{ contactId: string }>();
  const id = typeof contactId === "string" ? contactId : "";

  return <ReturnVisitDetailsScreen contactId={id} />;
}