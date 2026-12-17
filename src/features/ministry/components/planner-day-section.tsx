import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

import { colors, spacing, typography } from "@/constants/theme";
import { PlannedActivityCard } from "@/features/ministry/components/planned-activity-card";
import { useMinistryStore } from "@/features/ministry/context/ministry-store";
import { formatPlannerDayLabel } from "@/features/ministry/utils/week-utils";

type PlannerDaySectionProps = {
  isoDate: string;
};

export function PlannerDaySection({ isoDate }: PlannerDaySectionProps) {
  const router = useRouter();
  const { getActivitiesForDate } = useMinistryStore();
  const activities = getActivitiesForDate(isoDate);

  return (
    <View style={styles.section}>
      <Text style={styles.dayLabel}>{formatPlannerDayLabel(isoDate)}</Text>
      {activities.length === 0 ? (
        <Text style={styles.empty}>No activities planned</Text>
      ) : (
        <View style={styles.list}>
          {activities.map((activity) => (
            <PlannedActivityCard
              key={activity.id}
              activity={activity}
              compact
              onPress={() =>
                router.push({
                  pathname: "/ministry/activity/[activityId]",
                  params: { activityId: activity.id },
                })
              }
            />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: spacing.lg,
  },
  dayLabel: {
    ...typography.cardTitle,
    marginBottom: spacing.sm,
  },
  empty: {
    ...typography.caption,
    fontStyle: "italic",
    color: colors.textMuted,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: 8,
  },
  list: {
    gap: spacing.sm,
  },
});