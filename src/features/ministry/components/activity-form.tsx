import { useRouter } from "expo-router";
import { type ReactNode, useMemo, useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { DatePickerField } from "@/components/ui/date-picker-field";
import { colors, radius, spacing, typography } from "@/constants/theme";
import {
  todayIsoDate,
  useMinistryStore,
} from "@/features/ministry/context/ministry-store";
import type { MinistryActivityType, PlannedActivity } from "@/features/ministry/types";
import { ACTIVITY_TYPE_OPTIONS } from "@/features/ministry/utils/activity-types";
import { PrimaryButton } from "@/features/territories/components/primary-button";

type ActivityFormProps = {
  mode: "create" | "edit";
  activityId?: string;
  initialDate?: string;
};

function getInitialState(
  activity: PlannedActivity | undefined,
  initialDate?: string,
) {
  return {
    title: activity?.title ?? "",
    activityType: activity?.activityType ?? ("door_to_door" as MinistryActivityType),
    date: activity?.date ?? initialDate ?? todayIsoDate(),
    startTime: activity?.startTime ?? "",
    endTime: activity?.endTime ?? "",
    location: activity?.location ?? "",
    notes: activity?.notes ?? "",
  };
}

export function ActivityForm({ mode, activityId, initialDate }: ActivityFormProps) {
  const router = useRouter();
  const { getActivity, addActivity, updateActivity } = useMinistryStore();
  const existing = mode === "edit" && activityId ? getActivity(activityId) : undefined;

  const [form, setForm] = useState(() => getInitialState(existing, initialDate));

  const titleLabel = mode === "create" ? "New activity" : "Edit activity";

  const typeLabel = useMemo(
    () =>
      ACTIVITY_TYPE_OPTIONS.find((option) => option.value === form.activityType)
        ?.label ?? "",
    [form.activityType],
  );

  const save = () => {
    const date = form.date.trim();

    const payload = {
      title: form.title.trim() || typeLabel,
      activityType: form.activityType,
      date,
      startTime: form.startTime.trim() || undefined,
      endTime: form.endTime.trim() || undefined,
      location: form.location.trim() || undefined,
      notes: form.notes.trim() || undefined,
    };

    if (mode === "create") {
      const id = addActivity(payload);
      router.replace({
        pathname: "/ministry/activity/[activityId]",
        params: { activityId: id },
      });
      return;
    }

    if (!activityId || !existing) {
      Alert.alert("Activity not found");
      router.back();
      return;
    }

    updateActivity(activityId, payload);
    router.back();
  };

  if (mode === "edit" && activityId && !existing) {
    return (
      <View style={styles.missing}>
        <Text style={styles.missingText}>This activity could not be found.</Text>
        <PrimaryButton label="Go back" onPress={() => router.back()} />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      contentInsetAdjustmentBehavior="automatic"
    >
      <Text style={styles.title}>{titleLabel}</Text>
      <Text style={styles.subtitle}>
        Schedule on any date, including weeks beyond the planner view.
      </Text>

      <Field label="Activity type">
        <View style={styles.chipWrap}>
          {ACTIVITY_TYPE_OPTIONS.map((option) => {
            const selected = form.activityType === option.value;
            return (
              <Pressable
                key={option.value}
                onPress={() =>
                  setForm((current) => ({
                    ...current,
                    activityType: option.value,
                  }))
                }
                style={[
                  styles.chip,
                  selected && styles.chipSelected,
                ]}
              >
                <Text
                  style={[
                    styles.chipLabel,
                    selected && styles.chipLabelSelected,
                  ]}
                >
                  {option.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </Field>

      <Field label="Title (optional)">
        <TextInput
          value={form.title}
          onChangeText={(title) => setForm((current) => ({ ...current, title }))}
          placeholder={typeLabel}
          placeholderTextColor={colors.textMuted}
          style={styles.input}
        />
      </Field>

      <DatePickerField
        label="Date"
        value={form.date}
        onChange={(date) => setForm((current) => ({ ...current, date }))}
      />

      <View style={styles.row}>
        <View style={styles.half}>
          <Field label="Start time">
            <TextInput
              value={form.startTime}
              onChangeText={(startTime) =>
                setForm((current) => ({ ...current, startTime }))
              }
              placeholder="9:00 AM"
              placeholderTextColor={colors.textMuted}
              style={styles.input}
            />
          </Field>
        </View>
        <View style={styles.half}>
          <Field label="End time (optional)">
            <TextInput
              value={form.endTime}
              onChangeText={(endTime) =>
                setForm((current) => ({ ...current, endTime }))
              }
              placeholder="11:30 AM"
              placeholderTextColor={colors.textMuted}
              style={styles.input}
            />
          </Field>
        </View>
      </View>

      <Field label="Location or meeting point">
        <TextInput
          value={form.location}
          onChangeText={(location) =>
            setForm((current) => ({ ...current, location }))
          }
          placeholder="Kingdom Hall"
          placeholderTextColor={colors.textMuted}
          style={styles.input}
        />
      </Field>

      <Field label="Notes (optional)">
        <TextInput
          value={form.notes}
          onChangeText={(notes) => setForm((current) => ({ ...current, notes }))}
          placeholder="Details for yourself or the group"
          placeholderTextColor={colors.textMuted}
          multiline
          style={[styles.input, styles.textArea]}
        />
      </Field>

      <PrimaryButton
        label={mode === "create" ? "Save activity" : "Save changes"}
        onPress={save}
      />
    </ScrollView>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
    gap: spacing.md,
  },
  title: {
    ...typography.sectionTitle,
  },
  subtitle: {
    ...typography.body,
    marginBottom: spacing.sm,
  },
  field: {
    gap: spacing.sm,
  },
  fieldLabel: {
    ...typography.caption,
    fontWeight: "600",
    color: colors.textSecondary,
    textTransform: "uppercase",
    letterSpacing: 0.4,
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    ...typography.body,
    fontSize: 15,
    color: colors.textPrimary,
  },
  textArea: {
    minHeight: 96,
    textAlignVertical: "top",
    paddingTop: spacing.sm + 2,
  },
  row: {
    flexDirection: "row",
    gap: spacing.md,
  },
  half: {
    flex: 1,
  },
  chipWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
  },
  chip: {
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  chipSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
  },
  chipLabel: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  chipLabelSelected: {
    color: colors.primary,
    fontWeight: "600",
  },
  missing: {
    flex: 1,
    justifyContent: "center",
    padding: spacing.lg,
    gap: spacing.md,
    backgroundColor: colors.background,
  },
  missingText: {
    ...typography.body,
    textAlign: "center",
  },
});