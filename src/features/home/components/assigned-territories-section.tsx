import { MapPinned, Users } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/ui/card";
import { colors, radius, spacing, typography } from "@/constants/theme";
import { SectionHeading } from "@/features/home/components/section-heading";
import type {
  AssignedTerritory,
  TerritoryAssignmentType,
} from "@/features/home/types";

type AssignedTerritoriesSectionProps = {
  territories: AssignedTerritory[];
};

const typeAccent: Record<
  TerritoryAssignmentType,
  { icon: typeof MapPinned; tint: string; iconColor: string }
> = {
  personal: {
    icon: MapPinned,
    tint: colors.primarySoft,
    iconColor: colors.primary,
  },
  group: {
    icon: Users,
    tint: colors.borderMuted,
    iconColor: colors.textSecondary,
  },
};

export function AssignedTerritoriesSection({
  territories,
}: AssignedTerritoriesSectionProps) {
  return (
    <View style={styles.section}>
      <SectionHeading title="Assigned territories" />
      <View style={styles.list}>
        {territories.map((territory) => {
          const accent = typeAccent[territory.assignmentType];
          const Icon = accent.icon;
          return (
            <Card key={territory.id} style={styles.territoryCard}>
              <View style={styles.row}>
                <View
                  style={[styles.iconWrap, { backgroundColor: accent.tint }]}
                >
                  <Icon color={accent.iconColor} size={20} strokeWidth={2} />
                </View>
                <View style={styles.body}>
                  <View style={styles.titleRow}>
                    <Text style={styles.number}>Territory {territory.number}</Text>
                    <View style={styles.typePill}>
                      <Text style={styles.typePillText}>
                        {territory.assignmentType === "personal"
                          ? "Personal"
                          : "Group"}
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.typeLabel}>
                    {territory.assignmentTypeLabel}
                  </Text>
                  {territory.assignedDateLabel ? (
                    <Text style={styles.date}>
                      {territory.assignedDateLabel}
                    </Text>
                  ) : null}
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
    marginBottom: spacing.md,
  },
  list: {
    gap: spacing.sm,
  },
  territoryCard: {
    paddingVertical: spacing.sm + 4,
  },
  row: {
    flexDirection: "row",
    gap: spacing.md,
    alignItems: "flex-start",
  },
  iconWrap: {
    borderRadius: radius.sm,
    padding: spacing.sm,
  },
  body: {
    flex: 1,
    gap: 2,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  number: {
    ...typography.cardTitle,
    flex: 1,
  },
  typePill: {
    backgroundColor: colors.borderMuted,
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  typePillText: {
    ...typography.label,
    fontSize: 11,
    color: colors.textSecondary,
  },
  typeLabel: {
    ...typography.body,
    fontSize: 14,
  },
  date: {
    ...typography.caption,
    marginTop: spacing.xs,
  },
});