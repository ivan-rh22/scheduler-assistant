import { Alert, Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from "react-native";

import { Card } from "@/components/ui/card";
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
  canRecordVisitOutcome,
  formatVisitCountLabel,
} from "@/features/territories/utils/visit-workflow";

type AddressDetailScreenProps = {
  territoryId: string;
  addressId: string;
};

export function AddressDetailScreen({
  territoryId,
  addressId,
}: AddressDetailScreenProps) {
  const {
    getAddress,
    updateAddress,
    recordVisitOutcome,
    deleteVisitHistoryEntry,
    requestAddressDeletion,
    reviewDeletionRequest,
  } = useTerritoriesStore();

  const address = getAddress(territoryId, addressId);
  if (!address) {
    return null;
  }

  const patch = (changes: Partial<TerritoryAddress>) => {
    updateAddress(territoryId, address.id, changes);
  };

  const handleRequestDeletion = () => {
    const explanation = address.notes?.trim();
    if (!explanation) {
      Alert.alert(
        "Explanation required",
        "Add an explanation in Notes before requesting deletion.",
      );
      return;
    }

    const ok = requestAddressDeletion(territoryId, address.id, explanation);
    if (ok) {
      Alert.alert("Request submitted", "This address is pending review.");
    }
  };

  const confirmDeleteHistoryEntry = (entryId: string, summary: string) => {
    Alert.alert(
      "Delete visit entry?",
      `Remove "${summary}" from visit history? The address visit state will be recalculated from the remaining entries.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete entry",
          style: "destructive",
          onPress: () => {
            deleteVisitHistoryEntry(territoryId, address.id, entryId);
          },
        },
      ],
    );
  };

  const visitActionsAvailable = canRecordVisitOutcome(address);

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled"
    >
      <Card style={styles.card}>
        <Text style={styles.street}>{address.streetAddress}</Text>
        <AddressDesignationBadges address={address} />
        <Text style={styles.meta}>{formatVisitCountLabel(address)}</Text>
        <PrimaryButton
          label="Directions"
          variant="secondary"
          onPress={() => {
            void openDirectionsTo(address.coordinate, address.streetAddress);
          }}
        />
      </Card>

      <View style={styles.section}>
        <Text style={styles.label}>Resident name</Text>
        <TextInput
          style={styles.input}
          value={address.residentName ?? ""}
          onChangeText={(value) => {
            patch({ residentName: value || undefined });
          }}
          placeholder="Optional"
          placeholderTextColor={colors.textMuted}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Notes</Text>
        <TextInput
          style={[styles.input, styles.multiline]}
          value={address.notes ?? ""}
          onChangeText={(value) => {
            patch({ notes: value || undefined });
          }}
          placeholder="Visit notes, deletion explanation, etc."
          placeholderTextColor={colors.textMuted}
          multiline
        />
      </View>

      <View style={styles.switchRow}>
        <Text style={styles.switchLabel}>Do not visit</Text>
        <Switch
          value={address.doNotVisit}
          onValueChange={(value) => {
            patch({ doNotVisit: value });
          }}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Different language</Text>
        <TextInput
          style={styles.input}
          value={address.differentLanguage ?? ""}
          onChangeText={(value) => {
            patch({ differentLanguage: value || undefined });
          }}
          placeholder="e.g. Spanish (optional)"
          placeholderTextColor={colors.textMuted}
        />
      </View>

      {visitActionsAvailable ? (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Visit outcome</Text>
          <View style={styles.actionStack}>
            {canMarkNotHome(address) ? (
              <PrimaryButton
                label="Not home"
                variant="secondary"
                onPress={() => {
                  recordVisitOutcome(territoryId, address.id, "not_home");
                }}
              />
            ) : null}
            {canMarkAtHome(address) ? (
              <PrimaryButton
                label="At home"
                onPress={() => {
                  recordVisitOutcome(territoryId, address.id, "at_home");
                }}
              />
            ) : null}
            {canMarkLetterSent(address) ? (
              <PrimaryButton
                label="Letter sent"
                variant="secondary"
                onPress={() => {
                  recordVisitOutcome(territoryId, address.id, "letter_sent");
                }}
              />
            ) : null}
          </View>
        </View>
      ) : (
        <Text style={styles.completeNote}>
          Visit workflow complete for this address.
        </Text>
      )}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Visit history</Text>
        {address.visitHistory.length === 0 ? (
          <Text style={styles.emptyHistory}>No visits recorded yet.</Text>
        ) : (
          address.visitHistory.map((entry) => (
            <View key={entry.id} style={styles.historyRow}>
              <View style={styles.historyText}>
                <Text style={styles.historySummary}>{entry.summary}</Text>
                <Text style={styles.historyDate}>
                  {new Date(entry.recordedAt).toLocaleString()}
                </Text>
              </View>
              <Pressable
                onPress={() => {
                  confirmDeleteHistoryEntry(entry.id, entry.summary);
                }}
                style={styles.deleteHistoryButton}
              >
                <Text style={styles.deleteHistoryLabel}>Delete</Text>
              </Pressable>
            </View>
          ))
        )}
      </View>

      <View style={styles.section}>
        <PrimaryButton
          label="Request deletion"
          variant="destructive"
          onPress={handleRequestDeletion}
        />
        {address.deletionRequest?.status === "pending" ? (
          <Text style={styles.pendingNote}>
            Pending review: {address.deletionRequest.explanation}
          </Text>
        ) : null}
      </View>

      {address.deletionRequest?.status === "pending" ? (
        <Card style={styles.reviewerCard}>
          <Text style={styles.reviewerTitle}>Reviewer actions (demo)</Text>
          <Text style={styles.reviewerHint}>
            Simulates territory servant / service overseer review.
          </Text>
          <View style={styles.actionStack}>
            <PrimaryButton
              label="Approve deletion"
              onPress={() => {
                reviewDeletionRequest(territoryId, address.id, "approved");
              }}
            />
            <PrimaryButton
              label="Deny deletion"
              variant="secondary"
              onPress={() => {
                reviewDeletionRequest(territoryId, address.id, "denied");
              }}
            />
          </View>
        </Card>
      ) : null}
    </ScrollView>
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
  card: {
    gap: spacing.sm,
  },
  street: {
    ...typography.cardTitle,
    fontSize: 17,
  },
  meta: {
    ...typography.caption,
  },
  section: {
    gap: spacing.sm,
  },
  sectionTitle: {
    ...typography.sectionTitle,
    fontSize: 16,
  },
  label: {
    ...typography.caption,
    fontWeight: "600",
    color: colors.textSecondary,
  },
  input: {
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    ...typography.body,
    fontSize: 15,
    color: colors.textPrimary,
  },
  multiline: {
    minHeight: 96,
    textAlignVertical: "top",
  },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  switchLabel: {
    ...typography.cardTitle,
    fontSize: 15,
  },
  actionStack: {
    gap: spacing.sm,
  },
  completeNote: {
    ...typography.body,
    color: colors.successText,
  },
  historyRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  historyText: {
    flex: 1,
    gap: spacing.xs,
  },
  historySummary: {
    ...typography.body,
    fontSize: 14,
    color: colors.textPrimary,
  },
  historyDate: {
    ...typography.caption,
  },
  deleteHistoryButton: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  deleteHistoryLabel: {
    ...typography.label,
    fontSize: 12,
    color: colors.dangerText,
  },
  emptyHistory: {
    ...typography.caption,
  },
  pendingNote: {
    ...typography.caption,
    color: colors.warningText,
  },
  reviewerCard: {
    gap: spacing.sm,
  },
  reviewerTitle: {
    ...typography.cardTitle,
  },
  reviewerHint: {
    ...typography.caption,
  },
});