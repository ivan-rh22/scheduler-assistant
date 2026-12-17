import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { colors, spacing, typography } from "@/constants/theme";
import { PlannerDaySection } from "@/features/ministry/components/planner-day-section";
import { WeekNavigation } from "@/features/schedule/components/week-navigation";
import { PrimaryButton } from "@/features/territories/components/primary-button";
import {
  addWeeks,
  formatWeekRangeLabel,
  getDatesInWeek,
  isCurrentWeek,
  startOfWeek,
} from "@/features/ministry/utils/week-utils";

export function WeeklyPlannerScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [weekAnchor, setWeekAnchor] = useState(() => startOfWeek(new Date()));

  const weekStart = useMemo(() => startOfWeek(weekAnchor), [weekAnchor]);
  const weekLabel = formatWeekRangeLabel(weekStart);
  const dayDates = getDatesInWeek(weekStart);
  const showCurrentWeekButton = !isCurrentWeek(weekStart);

  return (
    <View style={styles.flex}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + spacing.md },
        ]}
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Weekly planner</Text>
        <Text style={styles.subtitle}>
          Plan ministry for each day of the week.
        </Text>
        <WeekNavigation
          weekLabel={weekLabel}
          onPreviousWeek={() => setWeekAnchor((current) => addWeeks(current, -1))}
          onNextWeek={() => setWeekAnchor((current) => addWeeks(current, 1))}
          onCurrentWeek={() => setWeekAnchor(startOfWeek(new Date()))}
          showCurrentWeekButton={showCurrentWeekButton}
        />
        {dayDates.map((isoDate) => (
          <PlannerDaySection key={isoDate} isoDate={isoDate} />
        ))}
        <PrimaryButton
          label="Add activity"
          onPress={() => router.push("/ministry/activity/new")}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  title: {
    ...typography.sectionTitle,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.body,
    marginBottom: spacing.md,
  },
});