import { useRouter } from "expo-router";
import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";

import { colors, spacing, typography } from "@/constants/theme";
import { PlannedActivityCard } from "@/features/ministry/components/planned-activity-card";
import { useMinistryStore } from "@/features/ministry/context/ministry-store";
import { formatPlannerDayLabel } from "@/features/ministry/utils/week-utils";
import { PrimaryButton } from "@/features/territories/components/primary-button";

type ActivityDetailsScreenProps = {
  activityId: string;
};

export function ActivityDetailsScreen({ activityId }: ActivityDetailsScreenProps) {
  const router = useRouter();
  const {
    getActivity,
    deleteActivity,
    hasHourRecordForPlannedActivity,
    getHourRecordForPlannedActivity,
  } = useMinistryStore();
  const activity = getActivity(activityId);

  if (!activity) {
    return (
      <View style={styles.missing}>
        <Text style={styles.missingText}>This activity could not be found.</Text>
        <PrimaryButton label="Go back" onPress={() => router.back()} />
      </View>
    );
  }

  const hasRecord = hasHourRecordForPlannedActivity(activityId);
  const linkedRecord = getHourRecordForPlannedActivity(activityId);

  const confirmDelete = () => {
    Alert.alert(
      "Delete activity?",
      "Remove this planned activity from your planner? Existing hour records are not deleted.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            deleteActivity(activityId);
            router.back();
          },
        },
      ],
    );
  };

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      contentInsetAdjustmentBehavior="automatic"
    >
      <Text style={styles.dateLabel}>{formatPlannerDayLabel(activity.date)}</Text>
      <PlannedActivityCard activity={activity} />

      <View style={styles.actions}>
        <PrimaryButton
          label="Edit"
          variant="secondary"
          onPress={() =>
            router.push({
              pathname: "/ministry/activity/[activityId]/edit",
              params: { activityId },
            })
          }
        />
        {!hasRecord ? (
          <PrimaryButton
            label="Record hours"
            onPress={() =>
              router.push({
                pathname: "/ministry/hours/record",
                params: { plannedActivityId: activityId },
              })
            }
          />
        ) : linkedRecord ? (
          <PrimaryButton
            label="View hour record"
            variant="secondary"
            onPress={() =>
              router.push({
                pathname: "/ministry/hours/[recordId]/edit",
                params: { recordId: linkedRecord.id },
              })
            }
          />
        ) : null}
        <PrimaryButton
          label="Delete activity"
          variant="destructive"
          onPress={confirmDelete}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    gap: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  dateLabel: {
    ...typography.caption,
    fontWeight: "600",
    color: colors.primary,
    textTransform: "uppercase",
    letterSpacing: 0.4,
  },
  actions: {
    gap: spacing.sm,
  },
  missing: {
    flex: 1,
    justifyContent: "center",
    padding: spacing.lg,
    gap: spacing.md,
    backgroundColor: colors.background,
  },
  missingText: {
    ...typography.body,
    textAlign: "center",
  },
});