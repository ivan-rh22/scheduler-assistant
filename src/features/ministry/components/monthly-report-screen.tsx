import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { ChevronLeft, ChevronRight } from "lucide-react-native";

import { Card } from "@/components/ui/card";
import { colors, radius, spacing, typography } from "@/constants/theme";
import { useMinistryStore } from "@/features/ministry/context/ministry-store";
import {
  formatClassificationLabel,
  formatDurationMinutes,
  formatYearMonthLabel,
  getCurrentYearMonth,
  isRecordInMonth,
  isSameYearMonth,
  shiftYearMonth,
  type YearMonth,
} from "@/features/ministry/utils/hour-display";
import { formatPlannerDayLabel } from "@/features/ministry/utils/week-utils";
import { PrimaryButton } from "@/features/territories/components/primary-button";

export function MonthlyReportScreen() {
  const router = useRouter();
  const {
    getMonthlyReport,
    listHourRecords,
    monthlyBibleStudyReports,
    setMonthlyBibleStudyReport,
  } = useMinistryStore();
  const [yearMonth, setYearMonth] = useState<YearMonth>(getCurrentYearMonth());
  const report = getMonthlyReport(yearMonth);
  const storedReport = monthlyBibleStudyReports.find(
    (entry) => entry.year === yearMonth.year && entry.month === yearMonth.month,
  );
  const [bibleStudiesDraft, setBibleStudiesDraft] = useState(
    String(report.bibleStudiesCount),
  );

  useEffect(() => {
    setBibleStudiesDraft(String(report.bibleStudiesCount));
  }, [report.bibleStudiesCount, yearMonth.year, yearMonth.month]);

  const monthRecords = listHourRecords().filter((record) =>
    isRecordInMonth(record, yearMonth),
  );
  const showCurrentMonthButton = !isSameYearMonth(yearMonth, getCurrentYearMonth());

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      contentInsetAdjustmentBehavior="automatic"
    >
      <View style={styles.nav}>
        <Pressable
          onPress={() => setYearMonth((current) => shiftYearMonth(current, -1))}
          style={styles.navButton}
          accessibilityLabel="Previous month"
        >
          <ChevronLeft color={colors.primary} size={22} />
        </Pressable>
        <Text style={styles.monthLabel}>{formatYearMonthLabel(yearMonth)}</Text>
        <Pressable
          onPress={() => setYearMonth((current) => shiftYearMonth(current, 1))}
          style={styles.navButton}
          accessibilityLabel="Next month"
        >
          <ChevronRight color={colors.primary} size={22} />
        </Pressable>
      </View>

      {showCurrentMonthButton ? (
        <Pressable
          onPress={() => setYearMonth(getCurrentYearMonth())}
          style={styles.currentMonthButton}
        >
          <Text style={styles.currentMonthLabel}>Current month</Text>
        </Pressable>
      ) : null}

      <Card emphasized style={styles.summary}>
        <Metric
          label="Service hours"
          value={formatDurationMinutes(report.serviceMinutes)}
        />
        <Metric
          label="Credit hours"
          value={formatDurationMinutes(report.creditMinutes)}
        />
        <Metric
          label="Total hours"
          value={formatDurationMinutes(report.totalMinutes)}
        />
        <View style={styles.metric}>
          <Text style={styles.metricLabel}>Bible studies (report)</Text>
          <TextInput
            value={bibleStudiesDraft}
            onChangeText={setBibleStudiesDraft}
            keyboardType="number-pad"
            style={styles.bibleStudiesInput}
            accessibilityLabel="Bible studies count for monthly report"
          />
          <Text style={styles.syncHint}>
            {storedReport
              ? "Saved for this month on this device"
              : "Defaults to Bible-study contacts with a visit this month until you save"}
          </Text>
          <Pressable
            onPress={() => {
              const parsed = parseInt(bibleStudiesDraft, 10);
              if (Number.isNaN(parsed) || parsed < 0) {
                return;
              }
              setMonthlyBibleStudyReport(yearMonth, parsed);
            }}
            style={styles.saveReportButton}
          >
            <Text style={styles.saveReportLabel}>Save Bible studies count</Text>
          </Pressable>
        </View>
      </Card>

      <PrimaryButton
        label="Record hours"
        onPress={() => router.push("/ministry/hours/record")}
      />

      <Text style={styles.sectionTitle}>Activity breakdown</Text>
      {monthRecords.length === 0 ? (
        <Text style={styles.empty}>
          No hour records for this month.
        </Text>
      ) : (
        monthRecords.map((record) => (
          <Card
            key={record.id}
            onPress={() =>
              router.push({
                pathname: "/ministry/hours/[recordId]/edit",
                params: { recordId: record.id },
              })
            }
            style={styles.recordCard}
          >
            <View style={styles.recordHeader}>
              <Text style={styles.recordDate}>
                {formatPlannerDayLabel(record.date)}
              </Text>
              <View
                style={[
                  styles.badge,
                  record.classification === "credit"
                    ? styles.creditBadge
                    : styles.serviceBadge,
                ]}
              >
                <Text
                  style={[
                    styles.badgeLabel,
                    record.classification === "credit"
                      ? styles.creditLabel
                      : styles.serviceLabel,
                  ]}
                >
                  {formatClassificationLabel(record.classification)}
                </Text>
              </View>
            </View>
            <Text style={styles.recordDuration}>
              {formatDurationMinutes(record.durationMinutes)}
            </Text>
            {record.description ? (
              <Text style={styles.recordDescription} numberOfLines={3}>
                {record.description}
              </Text>
            ) : null}
          </Card>
        ))
      )}
    </ScrollView>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.metric}>
      <Text style={styles.metricLabel}>{label}</Text>
      <Text style={styles.metricValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    gap: spacing.md,
    paddingBottom: spacing.xxl,
  },
  nav: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  navButton: {
    padding: spacing.sm,
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
  },
  monthLabel: {
    ...typography.sectionTitle,
    fontSize: 17,
  },
  currentMonthButton: {
    alignSelf: "center",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: colors.primarySoft,
  },
  currentMonthLabel: {
    ...typography.label,
    fontSize: 12,
    color: colors.primary,
  },
  summary: {
    gap: spacing.md,
  },
  metric: {
    gap: 2,
  },
  metricLabel: {
    ...typography.caption,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.4,
    color: colors.textSecondary,
  },
  metricValue: {
    ...typography.cardTitle,
    fontSize: 20,
    color: colors.primary,
  },
  syncHint: {
    ...typography.caption,
    fontStyle: "italic",
    marginTop: spacing.xs,
  },
  bibleStudiesInput: {
    ...typography.cardTitle,
    fontSize: 20,
    color: colors.primary,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    minWidth: 72,
    alignSelf: "flex-start",
  },
  saveReportButton: {
    alignSelf: "flex-start",
    marginTop: spacing.sm,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: colors.primarySoft,
  },
  saveReportLabel: {
    ...typography.label,
    fontSize: 12,
    color: colors.primary,
  },
  sectionTitle: {
    ...typography.sectionTitle,
    fontSize: 17,
    marginTop: spacing.sm,
  },
  empty: {
    ...typography.body,
    fontSize: 14,
    fontStyle: "italic",
    color: colors.textMuted,
  },
  recordCard: {
    gap: spacing.xs,
  },
  recordHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  recordDate: {
    ...typography.cardTitle,
    fontSize: 14,
    flex: 1,
  },
  badge: {
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
  },
  serviceBadge: {
    backgroundColor: colors.primarySoft,
  },
  creditBadge: {
    backgroundColor: colors.warningBg,
  },
  badgeLabel: {
    ...typography.label,
    fontSize: 10,
  },
  serviceLabel: {
    color: colors.primary,
  },
  creditLabel: {
    color: colors.warningText,
  },
  recordDuration: {
    ...typography.cardTitle,
    color: colors.primary,
  },
  recordDescription: {
    ...typography.body,
    fontSize: 14,
  },
});