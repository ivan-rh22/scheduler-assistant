import { useRouter } from "expo-router";
import { ChevronRight, Clock } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/ui/card";
import { colors, spacing, typography } from "@/constants/theme";
import { useMinistryStore } from "@/features/ministry/context/ministry-store";
import {
  formatDurationMinutes,
  formatYearMonthLabel,
  getCurrentYearMonth,
} from "@/features/ministry/utils/hour-display";

export function MinistryFeatureOverviewSection() {
  const router = useRouter();
  const { getMonthlyReport } = useMinistryStore();
  const currentMonth = getCurrentYearMonth();
  const report = getMonthlyReport(currentMonth);

  return (
    <View style={styles.section}>
      <Card emphasized style={styles.card}>
        <View style={styles.headerRow}>
          <Clock color={colors.primary} size={20} strokeWidth={2} />
          <Text style={styles.month}>{formatYearMonthLabel(currentMonth)}</Text>
        </View>
        <View style={styles.metrics}>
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
            <Text style={styles.metricLabel}>Bible studies</Text>
            <Text style={styles.metricValue}>
              {String(report.bibleStudiesCount)}
            </Text>
            <Text style={styles.syncHint}>
              Bible studies with a visit this month
            </Text>
          </View>
        </View>
        <Pressable
          onPress={() => router.push("/ministry/hours/month")}
          style={({ pressed }) => [styles.detailsLink, pressed && styles.pressed]}
        >
          <Text style={styles.detailsLabel}>Monthly report</Text>
          <ChevronRight color={colors.primary} size={18} strokeWidth={2} />
        </Pressable>
      </Card>
    </View>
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
  section: {
    marginBottom: spacing.md,
  },
  card: {
    gap: spacing.md,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  month: {
    ...typography.cardTitle,
    fontSize: 18,
  },
  metrics: {
    gap: spacing.md,
  },
  metric: {
    gap: 2,
  },
  metricLabel: {
    ...typography.caption,
    fontWeight: "600",
    color: colors.textSecondary,
    textTransform: "uppercase",
    letterSpacing: 0.4,
    fontSize: 11,
  },
  metricValue: {
    ...typography.cardTitle,
    fontSize: 20,
    color: colors.primary,
  },
  detailsLink: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  detailsLabel: {
    ...typography.cardTitle,
    fontSize: 14,
    color: colors.primary,
  },
  pressed: {
    opacity: 0.88,
  },
  syncHint: {
    ...typography.caption,
    fontStyle: "italic",
    marginTop: 2,
  },
});