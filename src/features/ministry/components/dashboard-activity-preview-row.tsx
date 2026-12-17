import { MapPin } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, spacing, typography } from "@/constants/theme";
import type { PlannedActivity } from "@/features/ministry/types";
import { formatActivityTimeRange } from "@/features/ministry/utils/activity-display";
import { getActivityTypeLabel } from "@/features/ministry/utils/activity-types";

type DashboardActivityPreviewRowProps = {
  activity: PlannedActivity;
  onPress: () => void;
};

export function DashboardActivityPreviewRow({
  activity,
  onPress,
}: DashboardActivityPreviewRowProps) {
  const time = formatActivityTimeRange(activity);
  const typeLabel = getActivityTypeLabel(activity.activityType);
  const title = activity.title.trim() || typeLabel;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <View style={styles.main}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <Text style={styles.meta}>
          {[time, typeLabel].filter(Boolean).join(" · ")}
        </Text>
        {activity.location ? (
          <View style={styles.locationRow}>
            <MapPin color={colors.textMuted} size={13} strokeWidth={2} />
            <Text style={styles.location} numberOfLines={1}>
              {activity.location}
            </Text>
          </View>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    backgroundColor: colors.surface,
    borderRadius: 10,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  pressed: {
    opacity: 0.9,
  },
  main: {
    gap: 3,
  },
  title: {
    ...typography.cardTitle,
    fontSize: 14,
  },
  meta: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 2,
  },
  location: {
    ...typography.caption,
    flex: 1,
    color: colors.textMuted,
  },
});