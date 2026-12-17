import { MapPin } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";

import { colors, radius, spacing, typography } from "@/constants/theme";
import { SectionHeading } from "@/features/home/components/section-heading";
import type { UpcomingEvent } from "@/features/home/types";

type UpcomingEventsSectionProps = {
  events: UpcomingEvent[];
};

export function UpcomingEventsSection({ events }: UpcomingEventsSectionProps) {
  return (
    <View style={styles.section}>
      <SectionHeading title="Upcoming events" />
      <View style={styles.list}>
        {events.map((event, index) => (
          <View
            key={event.id}
            style={[styles.row, index < events.length - 1 && styles.rowBorder]}
          >
            <View style={styles.dateColumn}>
              <Text style={styles.dateText} numberOfLines={2}>
                {event.dateLabel}
              </Text>
            </View>
            <View style={styles.details}>
              <Text style={styles.name}>{event.name}</Text>
              {event.timeLabel ? (
                <Text style={styles.meta}>{event.timeLabel}</Text>
              ) : null}
              {event.location ? (
                <View style={styles.locationRow}>
                  <MapPin
                    color={colors.textMuted}
                    size={14}
                    strokeWidth={2}
                  />
                  <Text style={styles.location} numberOfLines={1}>
                    {event.location}
                  </Text>
                </View>
              ) : null}
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: spacing.xl,
  },
  list: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  row: {
    flexDirection: "row",
    gap: spacing.md,
    paddingVertical: spacing.md,
  },
  rowBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderMuted,
  },
  dateColumn: {
    width: 92,
  },
  dateText: {
    ...typography.caption,
    fontWeight: "600",
    color: colors.textSecondary,
  },
  details: {
    flex: 1,
    gap: 2,
  },
  name: {
    ...typography.cardTitle,
    fontSize: 15,
  },
  meta: {
    ...typography.caption,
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
});