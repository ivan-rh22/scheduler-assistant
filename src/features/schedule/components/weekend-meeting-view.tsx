import { Copy } from "lucide-react-native";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/ui/card";
import { colors, radius, spacing, typography } from "@/constants/theme";
import { LabeledValueRow } from "@/features/schedule/components/assignment-row";
import { DutiesSection } from "@/features/schedule/components/duties-section";
import { MeetingSection } from "@/features/schedule/components/meeting-section";
import { MeetingSongRow } from "@/features/schedule/components/meeting-song-row";
import { OutgoingSpeakerCard } from "@/features/schedule/components/outgoing-speaker-card";
import { ScheduleEmptyState } from "@/features/schedule/components/schedule-empty-state";
import { ZoomSection } from "@/features/schedule/components/zoom-section";
import type { WeekendMeeting } from "@/features/schedule/types";
import { copyText } from "@/features/schedule/utils/clipboard";
import { formatMeetingHeaderDate } from "@/features/schedule/utils/week-utils";

type WeekendMeetingViewProps = {
  meeting: WeekendMeeting | null;
};

export function WeekendMeetingView({ meeting }: WeekendMeetingViewProps) {
  if (!meeting) {
    return (
      <ScheduleEmptyState message="No weekend meeting is scheduled for this week." />
    );
  }

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.meetingDate}>
        {formatMeetingHeaderDate(meeting.date)}
      </Text>

      <Card style={styles.block}>
        <MeetingSection title="Chairman">
          <LabeledValueRow label="Chairman" value={meeting.chairman} />
        </MeetingSection>
      </Card>

      <Card emphasized style={styles.publicTalkCard}>
        <MeetingSection title="Public Talk">
          <View style={styles.talkTitleRow}>
            <Text style={styles.talkTitle}>{meeting.publicTalk.title}</Text>
            <Pressable
              accessibilityLabel="Copy talk title"
              onPress={() => {
                void copyText("Talk title", meeting.publicTalk.title);
              }}
              style={({ pressed }) => [
                styles.copyButton,
                pressed && styles.copyPressed,
              ]}
            >
              <Copy color={colors.primary} size={18} strokeWidth={2} />
            </Pressable>
          </View>
          <LabeledValueRow label="Speaker" value={meeting.publicTalk.speaker} />
          <LabeledValueRow
            label="Congregation"
            value={meeting.publicTalk.congregation}
          />
        </MeetingSection>
      </Card>

      <Card style={styles.block}>
        <MeetingSection title="Watchtower Study">
          <MeetingSongRow
            label="Opening song"
            song={meeting.watchtower.openingSong}
          />
          <LabeledValueRow label="Reader" value={meeting.watchtower.reader} />
        </MeetingSection>
      </Card>

      {meeting.outgoingSpeakers.length > 0 ? (
        <View style={styles.outgoingSection}>
          <Text style={styles.outgoingTitle}>Outgoing</Text>
          <View style={styles.outgoingList}>
            {meeting.outgoingSpeakers.map((speaker) => (
              <OutgoingSpeakerCard key={speaker.id} speaker={speaker} />
            ))}
          </View>
        </View>
      ) : null}

      <DutiesSection duties={meeting.duties} />
      {meeting.zoom ? <ZoomSection zoom={meeting.zoom} /> : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  content: {
    paddingBottom: spacing.xl,
  },
  meetingDate: {
    ...typography.cardTitle,
    fontSize: 15,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  block: {
    marginBottom: spacing.md,
  },
  publicTalkCard: {
    marginBottom: spacing.md,
  },
  talkTitleRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.sm,
  },
  talkTitle: {
    ...typography.cardTitle,
    fontSize: 18,
    flex: 1,
  },
  copyButton: {
    padding: spacing.sm,
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
  },
  copyPressed: {
    opacity: 0.85,
  },
  outgoingSection: {
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  outgoingTitle: {
    ...typography.sectionTitle,
    fontSize: 16,
  },
  outgoingList: {
    gap: spacing.sm,
  },
});