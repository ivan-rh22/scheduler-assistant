import { useLocalSearchParams } from "expo-router";

import { ActivityDetailsScreen } from "@/features/ministry/components/activity-details-screen";

export default function ActivityDetailsRoute() {
  const { activityId } = useLocalSearchParams<{ activityId: string }>();
  const id = typeof activityId === "string" ? activityId : "";

  return <ActivityDetailsScreen activityId={id} />;
}