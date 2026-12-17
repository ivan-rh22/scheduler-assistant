import { useLocalSearchParams } from "expo-router";

import { ReturnVisitContactForm } from "@/features/ministry/components/return-visit-contact-form";

export default function EditReturnVisitRoute() {
  const { contactId } = useLocalSearchParams<{ contactId: string }>();
  const id = typeof contactId === "string" ? contactId : "";

  return <ReturnVisitContactForm mode="edit" contactId={id} />;
}