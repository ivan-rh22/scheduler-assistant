import { BookOpen } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/ui/card";
import { colors, radius, spacing, typography } from "@/constants/theme";
import type { ReturnVisitContact } from "@/features/ministry/types";
import {
  formatVisitedDate,
  getContactDisplayName,
  getContactLocationLine,
  getConversationPreview,
  getLastVisitedAt,
} from "@/features/ministry/utils/return-visit-display";

type ReturnVisitListItemProps = {
  contact: ReturnVisitContact;
  onPress: () => void;
};

export function ReturnVisitListItem({ contact, onPress }: ReturnVisitListItemProps) {
  const lastVisited = getLastVisitedAt(contact);
  const location = getContactLocationLine(contact);

  return (
    <Card onPress={onPress} style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.name} numberOfLines={1}>
          {getContactDisplayName(contact)}
        </Text>
        {contact.isBibleStudy ? (
          <View style={styles.studyBadge}>
            <BookOpen color={colors.successText} size={12} strokeWidth={2.5} />
            <Text style={styles.studyLabel}>Bible study</Text>
          </View>
        ) : null}
      </View>
      {location ? (
        <Text style={styles.location} numberOfLines={2}>
          {location}
        </Text>
      ) : null}
      <Text style={styles.preview} numberOfLines={2}>
        {getConversationPreview(contact)}
      </Text>
      <Text style={styles.lastVisit}>
        {lastVisited
          ? `Last visit · ${formatVisitedDate(lastVisited)}`
          : "No visits recorded yet"}
      </Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.xs,
    paddingVertical: spacing.sm + 4,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  name: {
    ...typography.cardTitle,
    fontSize: 15,
    flex: 1,
  },
  studyBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: colors.successBg,
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
  },
  studyLabel: {
    ...typography.label,
    fontSize: 10,
    color: colors.successText,
  },
  location: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  preview: {
    ...typography.body,
    fontSize: 14,
    color: colors.textPrimary,
  },
  lastVisit: {
    ...typography.caption,
    marginTop: spacing.xs,
  },
});