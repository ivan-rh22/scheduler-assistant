import { useRouter } from "expo-router";
import { Clock, Users } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, radius, spacing, typography } from "@/constants/theme";
import { useMinistryStore } from "@/features/ministry/context/ministry-store";
import {
  formatDurationMinutes,
  getCurrentYearMonth,
} from "@/features/ministry/utils/hour-display";

export function MinistryDashboardActionTiles() {
  const router = useRouter();
  const { getMonthlyReport, returnVisitContacts } = useMinistryStore();
  const monthReport = getMonthlyReport(getCurrentYearMonth());

  return (
    <View style={styles.row}>
      <Pressable
        onPress={() => router.push("/ministry/hours/record")}
        style={({ pressed }) => [styles.tile, pressed && styles.pressed]}
        accessibilityRole="button"
        accessibilityLabel="Record hours"
      >
        <View style={styles.iconWrap}>
          <Clock color={colors.primary} size={22} strokeWidth={2} />
        </View>
        <Text style={styles.title}>Record hours</Text>
        <Text style={styles.meta}>
          {formatDurationMinutes(monthReport.totalMinutes)} this month
        </Text>
        <Text style={styles.hint}>Service & credit time</Text>
      </Pressable>
      <Pressable
        onPress={() => router.push("/ministry/return-visits")}
        style={({ pressed }) => [styles.tile, pressed && styles.pressed]}
        accessibilityRole="button"
        accessibilityLabel="Return visits"
      >
        <View style={styles.iconWrap}>
          <Users color={colors.primary} size={22} strokeWidth={2} />
        </View>
        <Text style={styles.title}>Return visits</Text>
        <Text style={styles.meta}>
          {returnVisitContacts.length} contact
          {returnVisitContacts.length === 1 ? "" : "s"}
        </Text>
        <Text style={styles.hint}>
          {monthReport.bibleStudiesCount} Bible stud
          {monthReport.bibleStudiesCount === 1 ? "y" : "ies"} visited this month
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  tile: {
    flex: 1,
    minHeight: 118,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    justifyContent: "space-between",
  },
  pressed: {
    opacity: 0.92,
  },
  iconWrap: {
    alignSelf: "flex-start",
    backgroundColor: colors.primarySoft,
    borderRadius: radius.sm,
    padding: spacing.sm,
    marginBottom: spacing.xs,
  },
  title: {
    ...typography.cardTitle,
    fontSize: 15,
  },
  meta: {
    ...typography.caption,
    color: colors.textPrimary,
    fontWeight: "600",
    marginTop: spacing.xs,
  },
  hint: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
  },
});