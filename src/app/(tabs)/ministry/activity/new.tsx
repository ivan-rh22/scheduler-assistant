import { useLocalSearchParams } from "expo-router";

import { ActivityForm } from "@/features/ministry/components/activity-form";

export default function NewActivityRoute() {
  const { date } = useLocalSearchParams<{ date?: string }>();
  const initialDate = typeof date === "string" ? date : undefined;

  return <ActivityForm mode="create" initialDate={initialDate} />;
}