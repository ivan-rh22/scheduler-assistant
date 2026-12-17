import { ScrollView, StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/ui/card";
import { colors, spacing, typography } from "@/constants/theme";
import {
  AssignmentRow,
  LabeledValueRow,
  SimpleAssigneeRow,
} from "@/features/schedule/components/assignment-row";
import { DutiesSection } from "@/features/schedule/components/duties-section";
import { MeetingSection } from "@/features/schedule/components/meeting-section";
import { MeetingSongRow } from "@/features/schedule/components/meeting-song-row";
import { ScheduleEmptyState } from "@/features/schedule/components/schedule-empty-state";
import { ZoomSection } from "@/features/schedule/components/zoom-section";
import type { MidweekMeeting } from "@/features/schedule/types";
import { formatMeetingHeaderDate } from "@/features/schedule/utils/week-utils";

type MidweekMeetingViewProps = {
  meeting: MidweekMeeting | null;
};

export function MidweekMeetingView({ meeting }: MidweekMeetingViewProps) {
  if (!meeting) {
    return (
      <ScheduleEmptyState message="No midweek meeting is scheduled for this week." />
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

      <Card style={styles.programCard}>
        <MeetingSection title="Opening">
          <LabeledValueRow label="Chairman" value={meeting.opening.chairman} />
          {meeting.opening.secondaryChairman ? (
            <LabeledValueRow
              label="Secondary chairman"
              value={meeting.opening.secondaryChairman}
            />
          ) : null}
          <MeetingSongRow
            label="Opening song"
            song={meeting.opening.openingSong}
          />
          <LabeledValueRow
            label="Opening prayer"
            value={meeting.opening.openingPrayer}
          />
        </MeetingSection>

        <MeetingSection title="Treasures From God's Word">
          <AssignmentRow
            assignment={meeting.treasures.firstAssignment}
            showNumber={false}
          />
          <SimpleAssigneeRow
            label="Spiritual Gems"
            assignee={meeting.treasures.spiritualGems.assignee}
          />
          <SimpleAssigneeRow
            label="Bible Reading"
            assignee={meeting.treasures.bibleReading.assignee}
            minutes={meeting.treasures.bibleReading.minutes}
          />
        </MeetingSection>

        <MeetingSection title="Apply Yourself to the Field Ministry">
          {meeting.fieldMinistry.map((assignment) => (
            <AssignmentRow key={assignment.number} assignment={assignment} />
          ))}
        </MeetingSection>

        <MeetingSection title="Living as Christians">
          <AssignmentRow assignment={meeting.livingAsChristians.assignment7} />
          {meeting.livingAsChristians.assignment8 ? (
            <AssignmentRow
              assignment={meeting.livingAsChristians.assignment8}
            />
          ) : null}
          <View style={styles.cbsBlock}>
            <Text style={styles.cbsTitle}>
              9. Congregation Bible Study
            </Text>
            <Text style={styles.cbsStudy}>
              {meeting.livingAsChristians.congregationBibleStudy.title}
            </Text>
            <Text style={styles.cbsMeta}>
              {meeting.livingAsChristians.congregationBibleStudy.minutes} min
            </Text>
            <LabeledValueRow
              label="Conductor"
              value={
                meeting.livingAsChristians.congregationBibleStudy.conductor
              }
            />
            <LabeledValueRow
              label="Reader"
              value={meeting.livingAsChristians.congregationBibleStudy.reader}
            />
          </View>
        </MeetingSection>

        <MeetingSection title="Closing">
          <MeetingSongRow
            label="Closing song"
            song={meeting.closing.closingSong}
          />
          <LabeledValueRow
            label="Closing prayer"
            value={meeting.closing.closingPrayer}
          />
        </MeetingSection>
      </Card>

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
  programCard: {
    gap: spacing.lg,
    marginBottom: spacing.md,
  },
  cbsBlock: {
    gap: spacing.xs,
    paddingTop: spacing.xs,
  },
  cbsTitle: {
    ...typography.cardTitle,
    fontSize: 15,
  },
  cbsStudy: {
    ...typography.body,
    fontSize: 14,
    color: colors.textPrimary,
  },
  cbsMeta: {
    ...typography.caption,
    marginBottom: spacing.xs,
  },
});