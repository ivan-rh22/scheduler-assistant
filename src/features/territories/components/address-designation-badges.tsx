import { StyleSheet, Text, View } from "react-native";

import { colors, radius, spacing, typography } from "@/constants/theme";
import type { TerritoryAddress } from "@/features/territories/types/address";
import { formatVisitOutcome } from "@/features/territories/utils/visit-workflow";

type AddressDesignationBadgesProps = {
  address: TerritoryAddress;
};

export function AddressDesignationBadges({
  address,
}: AddressDesignationBadgesProps) {
  return (
    <View style={styles.row}>
      <View style={[styles.badge, styles.statusBadge]}>
        <Text style={styles.statusText}>
          {formatVisitOutcome(address.visitOutcome)}
        </Text>
      </View>
      {address.doNotVisit ? (
        <View style={[styles.badge, styles.dnvBadge]}>
          <Text style={styles.dnvText}>Do not visit</Text>
        </View>
      ) : null}
      {address.differentLanguage ? (
        <View style={[styles.badge, styles.languageBadge]}>
          <Text style={styles.languageText}>{address.differentLanguage}</Text>
        </View>
      ) : null}
      {address.deletionRequest?.status === "pending" ? (
        <View style={[styles.badge, styles.pendingBadge]}>
          <Text style={styles.pendingText}>Deletion pending</Text>
        </View>
      ) : null}
      {address.deletionRequest?.status === "denied" ? (
        <View style={[styles.badge, styles.deniedBadge]}>
          <Text style={styles.deniedText}>Deletion denied</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.xs,
  },
  badge: {
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
  },
  statusBadge: {
    backgroundColor: colors.primarySoft,
  },
  statusText: {
    ...typography.label,
    fontSize: 11,
    color: colors.primary,
  },
  dnvBadge: {
    backgroundColor: colors.dangerBg,
  },
  dnvText: {
    ...typography.label,
    fontSize: 11,
    color: colors.dangerText,
  },
  languageBadge: {
    backgroundColor: colors.warningBg,
  },
  languageText: {
    ...typography.label,
    fontSize: 11,
    color: colors.warningText,
  },
  pendingBadge: {
    backgroundColor: "#FEF3C7",
  },
  pendingText: {
    ...typography.label,
    fontSize: 11,
    color: "#B45309",
  },
  deniedBadge: {
    backgroundColor: colors.borderMuted,
  },
  deniedText: {
    ...typography.label,
    fontSize: 11,
    color: colors.textSecondary,
  },
});