import { useRouter } from "expo-router";
import { CalendarDays } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, spacing, typography } from "@/constants/theme";
import { DashboardActivityPreviewRow } from "@/features/ministry/components/dashboard-activity-preview-row";
import { useMinistryStore } from "@/features/ministry/context/ministry-store";
import { getDashboardPreviewActivities } from "@/features/ministry/utils/activity-display";

export function UpcomingActivitiesSection() {
  const router = useRouter();
  const { activities, getReportedPlannedActivityIds } = useMinistryStore();
  const { today, tomorrow } = getDashboardPreviewActivities(
    activities,
    getReportedPlannedActivityIds(),
  );
  const hasAny = today.length > 0 || tomorrow.length > 0;

  const openActivity = (activityId: string) => {
    router.push({
      pathname: "/ministry/activity/[activityId]",
      params: { activityId },
    });
  };

  return (
    <View style={styles.section}>
      <View style={styles.headerRow}>
        <View style={styles.heading}>
          <Text style={styles.title}>Upcoming activities</Text>
          <Text style={styles.subtitle}>Today and tomorrow only</Text>
        </View>
        <Pressable
          onPress={() => router.push("/ministry/planner")}
          accessibilityRole="button"
          accessibilityLabel="View planner"
          style={({ pressed }) => [styles.plannerButton, pressed && styles.pressed]}
        >
          <CalendarDays color={colors.primary} size={16} strokeWidth={2} />
          <Text style={styles.plannerLabel}>View Planner</Text>
        </Pressable>
      </View>

      {!hasAny ? (
        <Text style={styles.empty}>
          No planned activities for today or tomorrow.
        </Text>
      ) : (
        <View style={styles.groups}>
          {today.length > 0 ? (
            <DayGroup
              label="Today"
              activities={today}
              onPressActivity={openActivity}
            />
          ) : null}
          {tomorrow.length > 0 ? (
            <DayGroup
              label="Tomorrow"
              activities={tomorrow}
              onPressActivity={openActivity}
            />
          ) : null}
        </View>
      )}
    </View>
  );
}

function DayGroup({
  label,
  activities,
  onPressActivity,
}: {
  label: string;
  activities: ReturnType<typeof getDashboardPreviewActivities>["today"];
  onPressActivity: (id: string) => void;
}) {
  return (
    <View style={styles.dayGroup}>
      <Text style={styles.dayLabel}>{label}</Text>
      <View style={styles.list}>
        {activities.map((activity) => (
          <DashboardActivityPreviewRow
            key={activity.id}
            activity={activity}
            onPress={() => onPressActivity(activity.id)}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: spacing.xl,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  heading: {
    flex: 1,
    gap: spacing.xs,
  },
  title: {
    ...typography.sectionTitle,
  },
  subtitle: {
    ...typography.caption,
  },
  plannerButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm + 2,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    marginTop: 2,
  },
  plannerLabel: {
    ...typography.label,
    fontSize: 12,
    color: colors.primary,
  },
  pressed: {
    opacity: 0.88,
  },
  empty: {
    ...typography.body,
    fontSize: 14,
    fontStyle: "italic",
    color: colors.textMuted,
    paddingVertical: spacing.sm,
  },
  groups: {
    gap: spacing.md,
  },
  dayGroup: {
    gap: spacing.sm,
  },
  dayLabel: {
    ...typography.caption,
    fontWeight: "700",
    color: colors.primary,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  list: {
    gap: spacing.sm,
  },
});