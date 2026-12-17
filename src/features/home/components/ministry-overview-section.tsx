import { Clock } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/ui/card";
import { colors, spacing, typography } from "@/constants/theme";
import { SectionHeading } from "@/features/home/components/section-heading";
import { StatusBadge } from "@/features/home/components/status-badge";
import type { MinistryMonthReport } from "@/features/home/types";

type MinistryOverviewSectionProps = {
  reports: MinistryMonthReport[];
};

function formatHours(hours: number | null): string {
  if (hours === null) {
    return "—";
  }
  return `${hours} hr${hours === 1 ? "" : "s"}`;
}

export function MinistryOverviewSection({
  reports,
}: MinistryOverviewSectionProps) {
  const current = reports.find((report) => report.isCurrentMonth);
  const previous = reports.filter((report) => !report.isCurrentMonth);

  return (
    <View style={styles.section}>
      <SectionHeading
        title="Ministry overview"
        subtitle="Monthly hours and report status"
      />
      {current ? (
        <Card emphasized style={styles.currentCard}>
          <View style={styles.currentHeader}>
            <View style={styles.monthRow}>
              <Clock color={colors.primary} size={20} strokeWidth={2} />
              <Text style={styles.currentLabel}>Current month</Text>
            </View>
            <StatusBadge status={current.status} />
          </View>
          <Text style={styles.currentMonth}>
            {current.monthLabel} {current.year}
          </Text>
          <Text style={styles.hours}>
            <Text style={styles.hoursValue}>
              {formatHours(current.totalHours)}
            </Text>
            <Text style={styles.hoursCaption}> total reported</Text>
          </Text>
        </Card>
      ) : null}
      {previous.length > 0 ? (
        <View style={styles.previousList}>
          <Text style={styles.previousTitle}>Previous months</Text>
          {previous.map((report) => (
            <Card key={`${report.monthLabel}-${report.year}`} style={styles.rowCard}>
              <View style={styles.rowMain}>
                <Text style={styles.rowMonth}>
                  {report.monthLabel} {report.year}
                </Text>
                <Text style={styles.rowHours}>
                  {formatHours(report.totalHours)}
                </Text>
              </View>
              <StatusBadge status={report.status} />
            </Card>
          ))}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: spacing.xl,
  },
  currentCard: {
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  currentHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  monthRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  currentLabel: {
    ...typography.label,
    fontSize: 12,
    color: colors.primary,
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
  currentMonth: {
    ...typography.cardTitle,
    fontSize: 20,
  },
  hours: {
    marginTop: spacing.xs,
  },
  hoursValue: {
    ...typography.cardTitle,
    fontSize: 24,
    color: colors.primary,
  },
  hoursCaption: {
    ...typography.body,
    fontSize: 15,
  },
  previousList: {
    gap: spacing.sm,
  },
  previousTitle: {
    ...typography.caption,
    fontWeight: "600",
    color: colors.textSecondary,
    marginBottom: spacing.xs,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  rowCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
    paddingVertical: spacing.sm + 4,
  },
  rowMain: {
    flex: 1,
    gap: 2,
  },
  rowMonth: {
    ...typography.cardTitle,
    fontSize: 15,
  },
  rowHours: {
    ...typography.body,
    fontSize: 14,
  },
});