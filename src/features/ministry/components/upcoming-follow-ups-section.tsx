import { useRouter } from "expo-router";
import { CalendarClock } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/ui/card";
import { colors, spacing, typography } from "@/constants/theme";
import { SectionHeading } from "@/features/home/components/section-heading";
import { useMinistryStore } from "@/features/ministry/context/ministry-store";
import {
  formatFollowUpDate,
  getContactDisplayName,
} from "@/features/ministry/utils/return-visit-display";

export function UpcomingFollowUpsSection() {
  const router = useRouter();
  const followUps = useMinistryStore().getUpcomingFollowUps();

  if (followUps.length === 0) {
    return null;
  }

  return (
    <View style={styles.section}>
      <SectionHeading
        title="Upcoming follow-ups"
        subtitle="Return visits to schedule soon"
      />
      <View style={styles.list}>
        {followUps.slice(0, 5).map(({ contact, followUpDate }) => (
          <Card
            key={`${contact.id}-${followUpDate}`}
            onPress={() =>
              router.push({
                pathname: "/ministry/return-visits/[contactId]",
                params: { contactId: contact.id },
              })
            }
            style={styles.item}
          >
            <View style={styles.itemRow}>
              <CalendarClock color={colors.primary} size={18} strokeWidth={2} />
              <View style={styles.itemText}>
                <Text style={styles.name} numberOfLines={1}>
                  {getContactDisplayName(contact)}
                </Text>
                <Text style={styles.date}>{formatFollowUpDate(followUpDate)}</Text>
              </View>
            </View>
          </Card>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: spacing.lg,
  },
  list: {
    gap: spacing.sm,
  },
  item: {
    paddingVertical: spacing.sm + 2,
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  itemText: {
    flex: 1,
    gap: 2,
  },
  name: {
    ...typography.cardTitle,
    fontSize: 15,
  },
  date: {
    ...typography.caption,
    color: colors.textSecondary,
  },
});