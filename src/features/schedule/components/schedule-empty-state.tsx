import { StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/ui/card";
import { colors, spacing, typography } from "@/constants/theme";

type ScheduleEmptyStateProps = {
  message: string;
};

export function ScheduleEmptyState({ message }: ScheduleEmptyStateProps) {
  return (
    <Card style={styles.card}>
      <Text style={styles.message}>{message}</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingVertical: spacing.lg,
  },
  message: {
    ...typography.body,
    textAlign: "center",
    color: colors.textSecondary,
  },
});