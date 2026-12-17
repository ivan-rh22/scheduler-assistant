import { useLocalSearchParams } from "expo-router";

import { ActivityForm } from "@/features/ministry/components/activity-form";

export default function EditActivityRoute() {
  const { activityId } = useLocalSearchParams<{ activityId: string }>();
  const id = typeof activityId === "string" ? activityId : "";

  return <ActivityForm mode="edit" activityId={id} />;
}