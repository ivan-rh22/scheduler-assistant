import { useRouter } from "expo-router";
import { Alert, ScrollView, StyleSheet, Switch, Text, View } from "react-native";
import { BookOpen, Phone } from "lucide-react-native";

import { Card } from "@/components/ui/card";
import { colors, radius, spacing, typography } from "@/constants/theme";
import { useMinistryStore } from "@/features/ministry/context/ministry-store";
import {
  formatFollowUpDate,
  formatVisitedDate,
  formatVisitedTime,
  getContactDisplayName,
  getContactLocationLine,
  sortVisitsNewestFirst,
} from "@/features/ministry/utils/return-visit-display";
import { PrimaryButton } from "@/features/territories/components/primary-button";

type ReturnVisitDetailsScreenProps = {
  contactId: string;
};

export function ReturnVisitDetailsScreen({
  contactId,
}: ReturnVisitDetailsScreenProps) {
  const router = useRouter();
  const {
    getReturnVisitContact,
    deleteReturnVisitContact,
    deleteReturnVisitEntry,
    setReturnVisitBibleStudy,
  } = useMinistryStore();
  const contact = getReturnVisitContact(contactId);

  if (!contact) {
    return (
      <View style={styles.missing}>
        <Text style={styles.missingText}>Contact not found.</Text>
        <PrimaryButton label="Go back" onPress={() => router.back()} />
      </View>
    );
  }

  const location = getContactLocationLine(contact);
  const visits = sortVisitsNewestFirst(contact.visits);

  const confirmDeleteContact = () => {
    Alert.alert(
      "Delete contact?",
      `Remove ${getContactDisplayName(contact)} and all visit history? Territory addresses are not affected.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            deleteReturnVisitContact(contactId);
            router.back();
          },
        },
      ],
    );
  };

  const confirmDeleteVisit = (visitId: string, summary: string) => {
    Alert.alert("Delete visit?", `Remove this visit record?\n\n${summary}`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => deleteReturnVisitEntry(contactId, visitId),
      },
    ]);
  };

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      contentInsetAdjustmentBehavior="automatic"
    >
      <Card style={styles.headerCard}>
        <Text style={styles.name}>{getContactDisplayName(contact)}</Text>
        {location ? <Text style={styles.location}>{location}</Text> : null}
        {contact.phoneNumber ? (
          <View style={styles.phoneRow}>
            <Phone color={colors.textSecondary} size={16} strokeWidth={2} />
            <Text style={styles.meta}>{contact.phoneNumber}</Text>
          </View>
        ) : null}
        {contact.preferredLanguage ? (
          <Text style={styles.meta}>
            Language · {contact.preferredLanguage}
          </Text>
        ) : null}
        {contact.nextFollowUpDate ? (
          <Text style={styles.followUp}>
            Follow-up · {formatFollowUpDate(contact.nextFollowUpDate)}
          </Text>
        ) : null}
        {contact.notes ? (
          <Text style={styles.notes}>{contact.notes}</Text>
        ) : null}
      </Card>

      <View style={styles.switchCard}>
        <View style={styles.switchRow}>
          <View style={styles.switchText}>
            <View style={styles.studyTitleRow}>
              <BookOpen color={colors.successText} size={18} strokeWidth={2} />
              <Text style={styles.switchLabel}>Bible study</Text>
            </View>
            <Text style={styles.switchHint}>
              Toggle when this contact is an active study
            </Text>
          </View>
          <Switch
            value={contact.isBibleStudy}
            onValueChange={(value) => setReturnVisitBibleStudy(contactId, value)}
            trackColor={{ true: colors.primary, false: colors.border }}
          />
        </View>
      </View>

      <PrimaryButton
        label="Record visit"
        onPress={() =>
          router.push({
            pathname: "/ministry/return-visits/[contactId]/record-visit",
            params: { contactId },
          })
        }
      />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Visit history</Text>
        {visits.length === 0 ? (
          <Text style={styles.emptyHistory}>
            No visits yet. Record the first interaction above.
          </Text>
        ) : (
          visits.map((visit) => {
            const summary =
              visit.discussionNotes?.trim() ||
              formatVisitedDate(visit.visitedAt);
            return (
              <Card key={visit.id} style={styles.historyCard}>
                <Text style={styles.visitDate}>
                  {formatVisitedDate(visit.visitedAt)} ·{" "}
                  {formatVisitedTime(visit.visitedAt)}
                </Text>
                {visit.durationMinutes !== undefined ? (
                  <Text style={styles.visitMeta}>
                    {visit.durationMinutes} min
                  </Text>
                ) : null}
                {visit.discussionNotes ? (
                  <Text style={styles.visitNotes}>{visit.discussionNotes}</Text>
                ) : null}
                {visit.nextFollowUpDate ? (
                  <Text style={styles.visitFollowUp}>
                    Follow-up {formatFollowUpDate(visit.nextFollowUpDate)}
                  </Text>
                ) : null}
                <View style={styles.historyActions}>
                  <PrimaryButton
                    label="Edit"
                    variant="secondary"
                    compact
                    onPress={() =>
                      router.push({
                        pathname:
                          "/ministry/return-visits/[contactId]/visits/[visitId]/edit",
                        params: { contactId, visitId: visit.id },
                      })
                    }
                  />
                  <PrimaryButton
                    label="Delete"
                    variant="destructive"
                    compact
                    onPress={() => confirmDeleteVisit(visit.id, summary)}
                  />
                </View>
              </Card>
            );
          })
        )}
      </View>

      <View style={styles.footerActions}>
        <PrimaryButton
          label="Edit contact"
          variant="secondary"
          onPress={() =>
            router.push({
              pathname: "/ministry/return-visits/[contactId]/edit",
              params: { contactId },
            })
          }
        />
        <PrimaryButton
          label="Delete contact"
          variant="destructive"
          onPress={confirmDeleteContact}
        />
      </View>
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
  headerCard: {
    gap: spacing.sm,
  },
  name: {
    ...typography.cardTitle,
    fontSize: 20,
  },
  location: {
    ...typography.body,
    color: colors.textPrimary,
  },
  phoneRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  meta: {
    ...typography.body,
    fontSize: 14,
  },
  followUp: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: "600",
  },
  notes: {
    ...typography.body,
    marginTop: spacing.xs,
  },
  switchCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
  },
  switchText: {
    flex: 1,
    gap: 4,
  },
  studyTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  switchLabel: {
    ...typography.cardTitle,
    fontSize: 15,
  },
  switchHint: {
    ...typography.caption,
  },
  section: {
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  sectionTitle: {
    ...typography.sectionTitle,
    fontSize: 17,
  },
  emptyHistory: {
    ...typography.body,
    fontStyle: "italic",
  },
  historyCard: {
    gap: spacing.xs,
  },
  visitDate: {
    ...typography.cardTitle,
    fontSize: 14,
  },
  visitMeta: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  visitNotes: {
    ...typography.body,
    fontSize: 14,
    color: colors.textPrimary,
  },
  visitFollowUp: {
    ...typography.caption,
    color: colors.primary,
  },
  historyActions: {
    flexDirection: "row",
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  footerActions: {
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  missing: {
    flex: 1,
    justifyContent: "center",
    padding: spacing.lg,
    gap: spacing.md,
    backgroundColor: colors.background,
  },
  missingText: {
    ...typography.body,
    textAlign: "center",
  },
});