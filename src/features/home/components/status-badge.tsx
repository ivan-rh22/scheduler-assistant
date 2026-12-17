import { StyleSheet, Text, View } from "react-native";

import { colors, radius, spacing, typography } from "@/constants/theme";
import type { MinistrySubmissionStatus } from "@/features/home/types";

const statusConfig: Record<
  MinistrySubmissionStatus,
  { label: string; backgroundColor: string; color: string }
> = {
  submitted: {
    label: "Submitted",
    backgroundColor: colors.successBg,
    color: colors.successText,
  },
  pending: {
    label: "Pending",
    backgroundColor: colors.warningBg,
    color: colors.warningText,
  },
  not_submitted: {
    label: "Not submitted",
    backgroundColor: colors.dangerBg,
    color: colors.dangerText,
  },
};

type StatusBadgeProps = {
  status: MinistrySubmissionStatus;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <View style={[styles.badge, { backgroundColor: config.backgroundColor }]}>
      <Text style={[styles.label, { color: config.color }]}>{config.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: "flex-start",
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  label: {
    ...typography.label,
    fontSize: 12,
    lineHeight: 16,
  },
});