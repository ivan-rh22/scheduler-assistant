import { CalendarCheck, Mic2, Users } from "lucide-react-native";
import { type LucideIcon } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/ui/card";
import { colors, radius, spacing, typography } from "@/constants/theme";
import { SectionHeading } from "@/features/home/components/section-heading";
import type {
  AssignmentCategory,
  UpcomingAssignment,
} from "@/features/home/types";

const categoryIcons: Record<AssignmentCategory, LucideIcon> = {
  midweek: Mic2,
  weekend: CalendarCheck,
  ministry: Users,
};

type UpcomingAssignmentsSectionProps = {
  assignments: UpcomingAssignment[];
};

export function UpcomingAssignmentsSection({
  assignments,
}: UpcomingAssignmentsSectionProps) {
  return (
    <View style={styles.section}>
      <SectionHeading
        title="Upcoming assignments"
        subtitle="Your next meeting and ministry parts"
      />
      <View style={styles.list}>
        {assignments.map((assignment) => {
          const Icon = categoryIcons[assignment.category];
          return (
            <Card
              key={assignment.id}
              style={[
                styles.assignmentCard,
                assignment.isNext && styles.nextCard,
              ]}
            >
              {assignment.isNext ? (
                <View style={styles.nextBadge}>
                  <Text style={styles.nextBadgeText}>Next up</Text>
                </View>
              ) : null}
              <View style={styles.assignmentRow}>
                <View style={styles.iconWrap}>
                  <Icon color={colors.primary} size={20} strokeWidth={2} />
                </View>
                <View style={styles.assignmentBody}>
                  <Text style={styles.category}>{assignment.categoryLabel}</Text>
                  <Text style={styles.title}>{assignment.title}</Text>
                  <Text style={styles.meta}>{assignment.dateLabel}</Text>
                  <Text style={styles.meetingInfo}>
                    {assignment.meetingInfo}
                  </Text>
                </View>
              </View>
            </Card>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: spacing.xl,
  },
  list: {
    gap: spacing.md,
  },
  assignmentCard: {
    gap: spacing.sm,
  },
  nextCard: {
    borderWidth: 1,
    borderColor: "#93C5FD",
  },
  nextBadge: {
    alignSelf: "flex-start",
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
  },
  nextBadgeText: {
    ...typography.label,
    color: colors.primaryForeground,
    fontSize: 11,
  },
  assignmentRow: {
    flexDirection: "row",
    gap: spacing.md,
  },
  iconWrap: {
    marginTop: 2,
    backgroundColor: colors.primarySoft,
    borderRadius: radius.sm,
    padding: spacing.sm,
    alignSelf: "flex-start",
  },
  assignmentBody: {
    flex: 1,
    gap: 2,
  },
  category: {
    ...typography.caption,
    fontWeight: "500",
    color: colors.textSecondary,
  },
  title: {
    ...typography.cardTitle,
  },
  meta: {
    ...typography.body,
    fontSize: 14,
    marginTop: spacing.xs,
  },
  meetingInfo: {
    ...typography.caption,
    marginTop: 2,
  },
});