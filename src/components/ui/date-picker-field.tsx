import DateTimePicker, {
  type DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { Calendar } from "lucide-react-native";
import { useState } from "react";
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { colors, radius, spacing, typography } from "@/constants/theme";
import { parseLocalDate } from "@/features/schedule/utils/week-utils";
import { toIsoDate } from "@/features/ministry/utils/week-utils";

type DatePickerFieldProps = {
  label?: string;
  value: string;
  onChange: (isoDate: string) => void;
  minimumDate?: Date;
  maximumDate?: Date;
  optional?: boolean;
  emptyLabel?: string;
};

function formatPickerLabel(isoDate: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
    return "Select date";
  }
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(parseLocalDate(isoDate));
}

export function DatePickerField({
  label,
  value,
  onChange,
  minimumDate,
  maximumDate,
  optional = false,
  emptyLabel = "Not set",
}: DatePickerFieldProps) {
  const [showPicker, setShowPicker] = useState(false);
  const hasValue = /^\d{4}-\d{2}-\d{2}$/.test(value);
  const pickerDate = hasValue ? parseLocalDate(value) : new Date();

  const onPickerChange = (event: DateTimePickerEvent, selected?: Date) => {
    if (Platform.OS === "android") {
      setShowPicker(false);
    }
    if (event.type === "dismissed" || !selected) {
      return;
    }
    onChange(toIsoDate(selected));
  };

  return (
    <View style={styles.wrapper}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <Pressable
        onPress={() => setShowPicker(true)}
        style={({ pressed }) => [styles.field, pressed && styles.pressed]}
        accessibilityRole="button"
        accessibilityLabel={label ? `${label}, ${formatPickerLabel(value)}` : formatPickerLabel(value)}
      >
        <Calendar color={colors.primary} size={18} strokeWidth={2} />
        <Text style={styles.value}>
          {hasValue ? formatPickerLabel(value) : emptyLabel}
        </Text>
      </Pressable>
      {optional && hasValue ? (
        <Pressable onPress={() => onChange("")} style={styles.clearButton}>
          <Text style={styles.clearLabel}>Clear date</Text>
        </Pressable>
      ) : null}
      {showPicker ? (
        <DateTimePicker
          value={pickerDate}
          mode="date"
          display={Platform.OS === "ios" ? "spinner" : "default"}
          minimumDate={minimumDate}
          maximumDate={maximumDate}
          onChange={onPickerChange}
        />
      ) : null}
      {showPicker && Platform.OS === "ios" ? (
        <Pressable onPress={() => setShowPicker(false)} style={styles.doneButton}>
          <Text style={styles.doneLabel}>Done</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.sm,
  },
  label: {
    ...typography.caption,
    fontWeight: "600",
    color: colors.textSecondary,
    textTransform: "uppercase",
    letterSpacing: 0.4,
  },
  field: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 4,
  },
  pressed: {
    opacity: 0.9,
  },
  value: {
    ...typography.body,
    fontSize: 15,
    color: colors.textPrimary,
    flex: 1,
  },
  doneButton: {
    alignSelf: "flex-end",
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  doneLabel: {
    ...typography.cardTitle,
    fontSize: 15,
    color: colors.primary,
  },
  clearButton: {
    alignSelf: "flex-start",
    paddingVertical: 2,
  },
  clearLabel: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: "600",
  },
});