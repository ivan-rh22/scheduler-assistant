import { MapPin } from "lucide-react-native";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/ui/card";
import { colors, spacing, typography } from "@/constants/theme";
import { ScheduleEmptyState } from "@/features/schedule/components/schedule-empty-state";
import type { MinistryActivity } from "@/features/schedule/types";
import { formatDaySeparator } from "@/features/schedule/utils/week-utils";

type MinistryScheduleViewProps = {
  activities: MinistryActivity[];
};

function groupActivitiesByDay(
  activities: MinistryActivity[],
): Map<string, MinistryActivity[]> {
  const sorted = [...activities].sort((a, b) => {
    const dateCompare = a.date.localeCompare(b.date);
    if (dateCompare !== 0) {
      return dateCompare;
    }
    return a.startTime.localeCompare(b.startTime);
  });

  const grouped = new Map<string, MinistryActivity[]>();
  for (const activity of sorted) {
    const bucket = grouped.get(activity.date) ?? [];
    bucket.push(activity);
    grouped.set(activity.date, bucket);
  }
  return grouped;
}

function formatTimeRange(activity: MinistryActivity): string {
  if (activity.endTime) {
    return `${activity.startTime} – ${activity.endTime}`;
  }
  return activity.startTime;
}

export function MinistryScheduleView({
  activities,
}: MinistryScheduleViewProps) {
  if (activities.length === 0) {
    return (
      <ScheduleEmptyState message="No ministry activities are scheduled for this week." />
    );
  }

  const grouped = groupActivitiesByDay(activities);

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
    >
      {[...grouped.entries()].map(([date, dayActivities]) => (
        <View key={date} style={styles.dayGroup}>
          <Text style={styles.dayHeading}>{formatDaySeparator(date)}</Text>
          <View style={styles.dayList}>
            {dayActivities.map((activity) => (
              <Card key={activity.id} style={styles.activityCard}>
                <Text style={styles.activityName}>{activity.name}</Text>
                <Text style={styles.time}>{formatTimeRange(activity)}</Text>
                <View style={styles.locationRow}>
                  <MapPin
                    color={colors.primary}
                    size={16}
                    strokeWidth={2}
                  />
                  <Text style={styles.location}>{activity.location}</Text>
                </View>
                {activity.groupInfo ? (
                  <Text style={styles.meta}>{activity.groupInfo}</Text>
                ) : null}
                {activity.instructions ? (
                  <Text style={styles.instructions}>
                    {activity.instructions}
                  </Text>
                ) : null}
              </Card>
            ))}
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  content: {
    paddingBottom: spacing.xl,
    gap: spacing.lg,
  },
  dayGroup: {
    gap: spacing.sm,
  },
  dayHeading: {
    ...typography.sectionTitle,
    fontSize: 16,
    color: colors.textSecondary,
  },
  dayList: {
    gap: spacing.sm,
  },
  activityCard: {
    gap: spacing.xs,
  },
  activityName: {
    ...typography.cardTitle,
  },
  time: {
    ...typography.body,
    fontSize: 14,
    color: colors.textPrimary,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  location: {
    ...typography.body,
    fontSize: 14,
    fontWeight: "500",
    color: colors.primary,
    flex: 1,
  },
  meta: {
    ...typography.caption,
    marginTop: spacing.xs,
  },
  instructions: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
});