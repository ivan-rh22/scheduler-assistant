import { StyleSheet, Text, View } from "react-native";

import { colors, radius, spacing, typography } from "@/constants/theme";
import type { MeetingAssignment } from "@/features/schedule/types";

type AssignmentRowProps = {
  assignment: MeetingAssignment;
  showNumber?: boolean;
};

export function AssignmentRow({
  assignment,
  showNumber = true,
}: AssignmentRowProps) {
  return (
    <View style={styles.row}>
      {showNumber && assignment.number != null ? (
        <View style={styles.numberBadge}>
          <Text style={styles.numberText}>{assignment.number}</Text>
        </View>
      ) : null}
      <View style={styles.content}>
        <Text style={styles.title}>{assignment.title}</Text>
        <View style={styles.metaRow}>
          {assignment.minutes != null ? (
            <Text style={styles.meta}>{assignment.minutes} min</Text>
          ) : null}
          <Text style={styles.assignee}>{assignment.assignee}</Text>
        </View>
      </View>
    </View>
  );
}

type SimpleAssigneeRowProps = {
  label: string;
  assignee: string;
  minutes?: number;
};

export function SimpleAssigneeRow({
  label,
  assignee,
  minutes,
}: SimpleAssigneeRowProps) {
  return (
    <View style={styles.row}>
      <View style={styles.content}>
        <Text style={styles.title}>{label}</Text>
        <View style={styles.metaRow}>
          {minutes != null ? (
            <Text style={styles.meta}>{minutes} min</Text>
          ) : null}
          <Text style={styles.assignee}>{assignee}</Text>
        </View>
      </View>
    </View>
  );
}

type LabeledValueRowProps = {
  label: string;
  value: string;
};

export function LabeledValueRow({ label, value }: LabeledValueRowProps) {
  return (
    <View style={styles.labeledRow}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: spacing.md,
    alignItems: "flex-start",
  },
  numberBadge: {
    minWidth: 28,
    height: 28,
    borderRadius: radius.sm,
    backgroundColor: colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  numberText: {
    ...typography.label,
    color: colors.primary,
    fontSize: 13,
  },
  content: {
    flex: 1,
    gap: 2,
  },
  title: {
    ...typography.cardTitle,
    fontSize: 15,
  },
  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
    alignItems: "center",
  },
  meta: {
    ...typography.caption,
    fontWeight: "500",
    color: colors.textSecondary,
  },
  assignee: {
    ...typography.body,
    fontSize: 14,
    color: colors.textPrimary,
  },
  labeledRow: {
    gap: 2,
  },
  label: {
    ...typography.caption,
    fontWeight: "500",
    color: colors.textSecondary,
  },
  value: {
    ...typography.body,
    fontSize: 15,
    color: colors.textPrimary,
  },
});