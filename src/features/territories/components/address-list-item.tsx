import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, radius, spacing, typography } from "@/constants/theme";
import { AddressDesignationBadges } from "@/features/territories/components/address-designation-badges";
import { PrimaryButton } from "@/features/territories/components/primary-button";
import { useTerritoriesStore } from "@/features/territories/context/territories-store";
import type { TerritoryAddress } from "@/features/territories/types/address";
import { openDirectionsTo } from "@/features/territories/utils/open-directions";
import {
  canMarkAtHome,
  canMarkLetterSent,
  canMarkNotHome,
  formatVisitCountLabel,
} from "@/features/territories/utils/visit-workflow";

type AddressListItemProps = {
  territoryId: string;
  address: TerritoryAddress;
  selected: boolean;
  completedVariant?: boolean;
  letterSentHighlight?: boolean;
  onOpen: () => void;
};

export function AddressListItem({
  territoryId,
  address,
  selected,
  completedVariant = false,
  letterSentHighlight = false,
  onOpen,
}: AddressListItemProps) {
  const { recordVisitOutcome } = useTerritoriesStore();

  return (
    <Pressable
      onPress={onOpen}
      style={[
        styles.card,
        selected && styles.selected,
        completedVariant && styles.completedCard,
        letterSentHighlight && styles.letterSentCard,
      ]}
    >
      <View style={styles.headerRow}>
        <View style={styles.titleBlock}>
          <Text style={styles.street}>{address.streetAddress}</Text>
          {address.residentName ? (
            <Text style={styles.resident}>{address.residentName}</Text>
          ) : null}
        </View>
        <Text style={styles.visitCount}>{formatVisitCountLabel(address)}</Text>
      </View>

      <AddressDesignationBadges address={address} />

      {!completedVariant ? (
        <View style={styles.actions}>
          <PrimaryButton
            label="Directions"
            variant="secondary"
            compact
            onPress={() => {
              void openDirectionsTo(address.coordinate, address.streetAddress);
            }}
          />
          {canMarkNotHome(address) ? (
            <PrimaryButton
              label="Not home"
              variant="secondary"
              compact
              onPress={() => {
                recordVisitOutcome(territoryId, address.id, "not_home");
              }}
            />
          ) : null}
          {canMarkAtHome(address) ? (
            <PrimaryButton
              label="At home"
              compact
              onPress={() => {
                recordVisitOutcome(territoryId, address.id, "at_home");
              }}
            />
          ) : null}
          {canMarkLetterSent(address) ? (
            <PrimaryButton
              label="Letter sent"
              variant="secondary"
              compact
              onPress={() => {
                recordVisitOutcome(territoryId, address.id, "letter_sent");
              }}
            />
          ) : null}
        </View>
      ) : (
        <View style={styles.actions}>
          <PrimaryButton
            label="Directions"
            variant="secondary"
            compact
            onPress={() => {
              void openDirectionsTo(address.coordinate, address.streetAddress);
            }}
          />
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: spacing.sm,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: "transparent",
  },
  selected: {
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
  },
  completedCard: {
    backgroundColor: colors.borderMuted,
  },
  letterSentCard: {
    borderLeftWidth: 3,
    borderLeftColor: colors.warningText,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.sm,
  },
  titleBlock: {
    flex: 1,
    gap: 2,
  },
  street: {
    ...typography.cardTitle,
    fontSize: 15,
  },
  resident: {
    ...typography.body,
    fontSize: 14,
  },
  visitCount: {
    ...typography.caption,
    fontWeight: "600",
    color: colors.textSecondary,
    maxWidth: 110,
    textAlign: "right",
  },
  actions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
});