import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Card } from "@/components/ui/card";
import { colors, spacing, typography } from "@/constants/theme";
import { useMinistryStore } from "@/features/ministry/context/ministry-store";
import { getActivityTypeLabel } from "@/features/ministry/utils/activity-types";
import {
  formatClassificationLabel,
  formatDurationMinutes,
  formatYearMonthLabel,
  getCurrentYearMonth,
} from "@/features/ministry/utils/hour-display";
import { formatPlannerDayLabel } from "@/features/ministry/utils/week-utils";
import { PrimaryButton } from "@/features/territories/components/primary-button";

export function HourRecordsListScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { listHourRecords, getActivity } = useMinistryStore();
  const records = listHourRecords();

  return (
    <View style={styles.flex}>
      <View style={[styles.header, { paddingTop: spacing.md }]}>
        <Text style={styles.title}>Hour records</Text>
        <Text style={styles.subtitle}>
          {formatYearMonthLabel(getCurrentYearMonth())} and earlier entries
        </Text>
        <PrimaryButton
          label="Record hours"
          onPress={() => router.push("/ministry/hours/record")}
        />
      </View>
      <View style={styles.list}>
        {records.length === 0 ? (
          <Text style={styles.empty}>No hour records yet.</Text>
        ) : (
          records.map((record) => {
            const linked = record.plannedActivityId
              ? getActivity(record.plannedActivityId)
              : undefined;
            return (
              <Card
                key={record.id}
                onPress={() =>
                  router.push({
                    pathname: "/ministry/hours/[recordId]/edit",
                    params: { recordId: record.id },
                  })
                }
                style={styles.card}
              >
                <View style={styles.cardHeader}>
                  <Text style={styles.date}>{formatPlannerDayLabel(record.date)}</Text>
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
                <Text style={styles.duration}>
                  {formatDurationMinutes(record.durationMinutes)}
                </Text>
                {record.ministryActivityType ? (
                  <Text style={styles.type}>
                    {getActivityTypeLabel(record.ministryActivityType)}
                  </Text>
                ) : null}
                {record.description ? (
                  <Text style={styles.description} numberOfLines={2}>
                    {record.description}
                  </Text>
                ) : null}
                {linked ? (
                  <Text style={styles.linked} numberOfLines={1}>
                    Linked · {linked.title || getActivityTypeLabel(linked.activityType)}
                  </Text>
                ) : null}
              </Card>
            );
          })
        )}
      </View>
      <View style={{ height: insets.bottom }} />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  title: {
    ...typography.sectionTitle,
  },
  subtitle: {
    ...typography.body,
    marginBottom: spacing.xs,
  },
  list: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
    paddingBottom: spacing.xl,
  },
  empty: {
    ...typography.body,
    fontStyle: "italic",
    color: colors.textMuted,
  },
  card: {
    gap: spacing.xs,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  date: {
    ...typography.cardTitle,
    fontSize: 15,
    flex: 1,
  },
  badge: {
    borderRadius: 9999,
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
  duration: {
    ...typography.cardTitle,
    fontSize: 18,
    color: colors.primary,
  },
  type: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  description: {
    ...typography.body,
    fontSize: 14,
  },
  linked: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
  },
});