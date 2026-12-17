import { StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/ui/card";
import { colors, spacing, typography } from "@/constants/theme";
import { LabeledValueRow } from "@/features/schedule/components/assignment-row";
import { MeetingSection } from "@/features/schedule/components/meeting-section";
import type { MeetingDuties } from "@/features/schedule/types";

type DutiesSectionProps = {
  duties: MeetingDuties;
};

function PeopleList({ label, people }: { label: string; people: string[] }) {
  return (
    <View style={styles.listBlock}>
      <Text style={styles.listLabel}>{label}</Text>
      {people.map((person) => (
        <Text key={person} style={styles.listPerson}>
          {person}
        </Text>
      ))}
    </View>
  );
}

export function DutiesSection({ duties }: DutiesSectionProps) {
  const hasAny =
    duties.audio ||
    duties.video ||
    (duties.microphones && duties.microphones.length > 0) ||
    duties.platform ||
    (duties.attendants && duties.attendants.length > 0) ||
    duties.door ||
    duties.cleaningGroup != null;

  if (!hasAny) {
    return null;
  }

  return (
    <Card style={styles.card}>
      <MeetingSection title="Duties">
        {duties.audio ? (
          <LabeledValueRow label="Audio" value={duties.audio} />
        ) : null}
        {duties.video ? (
          <LabeledValueRow label="Video" value={duties.video} />
        ) : null}
        {duties.platform ? (
          <LabeledValueRow label="Platform" value={duties.platform} />
        ) : null}
        {duties.door ? (
          <LabeledValueRow label="Door" value={duties.door} />
        ) : null}
        {duties.cleaningGroup != null ? (
          <LabeledValueRow
            label="Cleaning"
            value={`Group ${duties.cleaningGroup}`}
          />
        ) : null}
        {duties.microphones && duties.microphones.length > 0 ? (
          <PeopleList label="Microphones" people={duties.microphones} />
        ) : null}
        {duties.attendants && duties.attendants.length > 0 ? (
          <PeopleList label="Attendants" people={duties.attendants} />
        ) : null}
      </MeetingSection>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.md,
  },
  listBlock: {
    gap: spacing.xs,
  },
  listLabel: {
    ...typography.caption,
    fontWeight: "600",
    color: colors.textSecondary,
  },
  listPerson: {
    ...typography.body,
    fontSize: 15,
    color: colors.textPrimary,
  },
});