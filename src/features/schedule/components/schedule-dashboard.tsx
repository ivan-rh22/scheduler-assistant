import { useMemo, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { colors, spacing, typography } from "@/constants/theme";
import { getWeeklySchedule } from "@/features/schedule/data/mock-schedule-data";
import { MidweekMeetingView } from "@/features/schedule/components/midweek-meeting-view";
import { MinistryScheduleView } from "@/features/schedule/components/ministry-schedule-view";
import { ScheduleTypeSelector } from "@/features/schedule/components/schedule-type-selector";
import { WeekNavigation } from "@/features/schedule/components/week-navigation";
import { WeekendMeetingView } from "@/features/schedule/components/weekend-meeting-view";
import type { ScheduleViewType } from "@/features/schedule/types";
import {
  addWeeks,
  formatWeekRangeLabel,
  isCurrentWeek,
  startOfWeek,
  toWeekKey,
} from "@/features/schedule/utils/week-utils";

export function ScheduleDashboard() {
  const insets = useSafeAreaInsets();
  const [weekStart, setWeekStart] = useState(() => startOfWeek(new Date()));
  const [scheduleType, setScheduleType] = useState<ScheduleViewType>("midweek");

  const weekKey = toWeekKey(weekStart);
  const schedule = useMemo(
    () => getWeeklySchedule(weekKey),
    [weekKey],
  );

  const weekLabel = formatWeekRangeLabel(weekStart);
  const onCurrentWeek = isCurrentWeek(weekStart);

  return (
    <View style={styles.root}>
      <View
        style={[
          styles.header,
          { paddingTop: insets.top + spacing.lg },
        ]}
      >
        <Text style={styles.title}>Schedule</Text>
        <WeekNavigation
          weekLabel={weekLabel}
          onPreviousWeek={() => {
            setWeekStart((current) => addWeeks(current, -1));
          }}
          onNextWeek={() => {
            setWeekStart((current) => addWeeks(current, 1));
          }}
          onCurrentWeek={() => {
            setWeekStart(startOfWeek(new Date()));
          }}
          showCurrentWeekButton={!onCurrentWeek}
        />
        <ScheduleTypeSelector value={scheduleType} onChange={setScheduleType} />
      </View>

      <View style={styles.body}>
        {scheduleType === "midweek" ? (
          <MidweekMeetingView meeting={schedule.midweek} />
        ) : null}
        {scheduleType === "weekend" ? (
          <WeekendMeetingView meeting={schedule.weekend} />
        ) : null}
        {scheduleType === "ministry" ? (
          <MinistryScheduleView activities={schedule.ministryActivities} />
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderMuted,
    backgroundColor: colors.background,
  },
  title: {
    ...typography.title,
    marginBottom: spacing.md,
  },
  body: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
});