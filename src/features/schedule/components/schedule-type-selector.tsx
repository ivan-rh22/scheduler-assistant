import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, radius, spacing, typography } from "@/constants/theme";
import type { ScheduleViewType } from "@/features/schedule/types";

const options: { value: ScheduleViewType; label: string }[] = [
  { value: "midweek", label: "Midweek" },
  { value: "weekend", label: "Weekend" },
  { value: "ministry", label: "Ministry" },
];

type ScheduleTypeSelectorProps = {
  value: ScheduleViewType;
  onChange: (value: ScheduleViewType) => void;
};

export function ScheduleTypeSelector({
  value,
  onChange,
}: ScheduleTypeSelectorProps) {
  return (
    <View style={styles.track}>
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <Pressable
            key={option.value}
            onPress={() => {
              onChange(option.value);
            }}
            style={[styles.segment, selected && styles.segmentSelected]}
          >
            <Text
              style={[styles.segmentLabel, selected && styles.segmentLabelSelected]}
            >
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: "row",
    backgroundColor: colors.borderMuted,
    borderRadius: radius.md,
    padding: 3,
    marginBottom: spacing.md,
  },
  segment: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: spacing.sm,
    borderRadius: radius.sm - 2,
  },
  segmentSelected: {
    backgroundColor: colors.surface,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 1,
  },
  segmentLabel: {
    ...typography.label,
    fontSize: 13,
    color: colors.textSecondary,
  },
  segmentLabelSelected: {
    color: colors.primary,
  },
});