import { ChevronLeft, ChevronRight } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, radius, spacing, typography } from "@/constants/theme";

type WeekNavigationProps = {
  weekLabel: string;
  onPreviousWeek: () => void;
  onNextWeek: () => void;
  onCurrentWeek: () => void;
  showCurrentWeekButton: boolean;
};

export function WeekNavigation({
  weekLabel,
  onPreviousWeek,
  onNextWeek,
  onCurrentWeek,
  showCurrentWeekButton,
}: WeekNavigationProps) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.row}>
        <Pressable
          accessibilityLabel="Previous week"
          onPress={onPreviousWeek}
          style={({ pressed }) => [
            styles.iconButton,
            pressed && styles.pressed,
          ]}
        >
          <ChevronLeft color={colors.primary} size={22} strokeWidth={2} />
        </Pressable>
        <Text style={styles.range}>{weekLabel}</Text>
        <Pressable
          accessibilityLabel="Next week"
          onPress={onNextWeek}
          style={({ pressed }) => [
            styles.iconButton,
            pressed && styles.pressed,
          ]}
        >
          <ChevronRight color={colors.primary} size={22} strokeWidth={2} />
        </Pressable>
      </View>
      {showCurrentWeekButton ? (
        <Pressable
          onPress={onCurrentWeek}
          style={({ pressed }) => [
            styles.todayButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.todayLabel}>Current week</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  iconButton: {
    padding: spacing.sm,
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
  },
  range: {
    ...typography.cardTitle,
    fontSize: 16,
    flex: 1,
    textAlign: "center",
  },
  todayButton: {
    alignSelf: "center",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: colors.primarySoft,
  },
  todayLabel: {
    ...typography.label,
    fontSize: 12,
    color: colors.primary,
  },
  pressed: {
    opacity: 0.85,
  },
});