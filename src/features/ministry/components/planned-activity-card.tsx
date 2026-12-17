import { MapPin, Sparkles } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/ui/card";
import { colors, radius, spacing, typography } from "@/constants/theme";
import { useMinistryStore } from "@/features/ministry/context/ministry-store";
import type { PlannedActivity } from "@/features/ministry/types";
import { formatActivityTimeRange } from "@/features/ministry/utils/activity-display";
import { getActivityTypeLabel } from "@/features/ministry/utils/activity-types";

type PlannedActivityCardProps = {
  activity: PlannedActivity;
  onPress?: () => void;
  compact?: boolean;
  showDayHeader?: string;
};

export function PlannedActivityCard({
  activity,
  onPress,
  compact = false,
  showDayHeader,
}: PlannedActivityCardProps) {
  const { hasHourRecordForPlannedActivity } = useMinistryStore();
  const isReported = hasHourRecordForPlannedActivity(activity.id);

  const timeRange = formatActivityTimeRange(activity);
  const typeLabel = getActivityTypeLabel(activity.activityType);
  const title = activity.title.trim() || typeLabel;

  const borderColor =
    activity.activityType === "special_project" && !isReported
      ? "#FCD34D"
      : colors.border;
  const opacity = isReported ? 0.75 : 1;

  const content = (
    <View style={[styles.inner, compact && styles.innerCompact, { opacity }]}>
      {showDayHeader ? (
        <Text style={styles.dayHeader}>{showDayHeader}</Text>
      ) : null}
      <View style={styles.titleRow}>
        <Text style={styles.title} numberOfLines={2}>
          {title}
        </Text>
        {activity.activityType === "special_project" ? (
          <Sparkles color={colors.warningText} size={18} strokeWidth={2} />
        ) : null}
      </View>
      <Text style={styles.type}>{typeLabel}</Text>
      {timeRange ? <Text style={styles.time}>{timeRange}</Text> : null}
      {activity.location ? (
        <View style={styles.locationRow}>
          <MapPin color={colors.textMuted} size={14} strokeWidth={2} />
          <Text style={styles.location} numberOfLines={2}>
            {activity.location}
          </Text>
        </View>
      ) : null}
      {activity.notes && !compact ? (
        <Text style={styles.notes} numberOfLines={2}>
          {activity.notes}
        </Text>
      ) : null}
      {isReported ? (
        <View style={[styles.badge, { backgroundColor: colors.successBg }]}>
          <Text style={[styles.badgeLabel, { color: colors.successText }]}>
            Hours recorded
          </Text>
        </View>
      ) : activity.activityType === "special_project" ? (
        <View style={[styles.badge, { backgroundColor: colors.warningBg }]}>
          <Text style={[styles.badgeLabel, { color: colors.warningText }]}>
            Special project
          </Text>
        </View>
      ) : null}
    </View>
  );

  if (onPress) {
    return (
      <Card
        onPress={onPress}
        style={[styles.card, { borderWidth: 1, borderColor }]}
      >
        {content}
      </Card>
    );
  }

  return (
    <Card style={[styles.card, { borderWidth: 1, borderColor }]}>{content}</Card>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingVertical: spacing.sm + 2,
  },
  inner: {
    gap: spacing.xs,
  },
  innerCompact: {
    gap: 2,
  },
  dayHeader: {
    ...typography.caption,
    fontWeight: "600",
    color: colors.primary,
    marginBottom: spacing.xs,
    textTransform: "uppercase",
    letterSpacing: 0.4,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  title: {
    ...typography.cardTitle,
    fontSize: 15,
    flex: 1,
  },
  type: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  time: {
    ...typography.body,
    fontSize: 14,
    color: colors.textPrimary,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.xs,
    marginTop: 2,
  },
  location: {
    ...typography.caption,
    flex: 1,
    color: colors.textSecondary,
  },
  notes: {
    ...typography.caption,
    marginTop: spacing.xs,
  },
  badge: {
    alignSelf: "flex-start",
    marginTop: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.full,
  },
  badgeLabel: {
    ...typography.label,
    fontSize: 11,
  },
});