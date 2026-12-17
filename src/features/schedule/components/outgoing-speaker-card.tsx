import { MapPin } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/ui/card";
import { colors, spacing, typography } from "@/constants/theme";
import type { OutgoingSpeaker } from "@/features/schedule/types";

type OutgoingSpeakerCardProps = {
  speaker: OutgoingSpeaker;
};

export function OutgoingSpeakerCard({ speaker }: OutgoingSpeakerCardProps) {
  const location = `${speaker.city}, ${speaker.stateProvince}, ${speaker.country}`;

  return (
    <Card style={styles.card}>
      <Text style={styles.name}>{speaker.speakerName}</Text>
      <Text style={styles.congregation}>{speaker.congregationName}</Text>
      <View style={styles.locationRow}>
        <MapPin color={colors.textMuted} size={14} strokeWidth={2} />
        <Text style={styles.location}>{location}</Text>
      </View>
      <View style={styles.divider} />
      <Text style={styles.talkTitle}>{speaker.talkTitle}</Text>
      <Text style={styles.meta}>
        {speaker.meetingDate} · {speaker.meetingTime}
      </Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.xs,
    borderLeftWidth: 3,
    borderLeftColor: colors.primary,
  },
  name: {
    ...typography.cardTitle,
  },
  congregation: {
    ...typography.body,
    fontSize: 14,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 2,
  },
  location: {
    ...typography.caption,
    flex: 1,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.borderMuted,
    marginVertical: spacing.sm,
  },
  talkTitle: {
    ...typography.cardTitle,
    fontSize: 15,
  },
  meta: {
    ...typography.caption,
    marginTop: 2,
  },
});