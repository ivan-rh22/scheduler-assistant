import { useRouter } from "expo-router";
import { type ReactNode, useEffect, useState } from "react";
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
import type {
  MinistryActivityType,
  MinistryHourClassification,
  PlannedActivity,
} from "@/features/ministry/types";
import { formatPlannerDayLabel } from "@/features/ministry/utils/week-utils";
import { ACTIVITY_TYPE_OPTIONS } from "@/features/ministry/utils/activity-types";
import { formatActivityTimeRange } from "@/features/ministry/utils/activity-display";
import { getActivityTypeLabel } from "@/features/ministry/utils/activity-types";
import {
  durationToHoursMinutes,
  parseHoursMinutesInput,
  suggestedClassificationForActivityType,
} from "@/features/ministry/utils/hour-display";
import { suggestedDurationFieldsFromPlannedActivity } from "@/features/ministry/utils/planned-activity-schedule";
import { PrimaryButton } from "@/features/territories/components/primary-button";

type HourRecordFormProps = {
  mode: "create" | "edit";
  recordId?: string;
  initialPlannedActivityId?: string;
};

type EntrySource = "manual" | "planned";

export function HourRecordForm({
  mode,
  recordId,
  initialPlannedActivityId,
}: HourRecordFormProps) {
  const router = useRouter();
  const {
    getHourRecord,
    getActivity,
    getEligiblePlannedActivitiesForHours,
    hasHourRecordForPlannedActivity,
    addHourRecord,
    updateHourRecord,
    deleteHourRecord,
  } = useMinistryStore();

  const existing =
    mode === "edit" && recordId ? getHourRecord(recordId) : undefined;

  const eligibleActivities = getEligiblePlannedActivitiesForHours();

  const initialPlanned =
    initialPlannedActivityId && mode === "create"
      ? getActivity(initialPlannedActivityId)
      : undefined;

  const [entrySource, setEntrySource] = useState<EntrySource>(() =>
    initialPlannedActivityId || existing?.plannedActivityId ? "planned" : "manual",
  );
  const [plannedActivityId, setPlannedActivityId] = useState<string | undefined>(
    () =>
      existing?.plannedActivityId ??
      (initialPlanned && !hasHourRecordForPlannedActivity(initialPlanned.id)
        ? initialPlanned.id
        : undefined),
  );

  const linkedActivity = plannedActivityId
    ? getActivity(plannedActivityId)
    : undefined;

  const [date, setDate] = useState(
    existing?.date ??
      linkedActivity?.date ??
      initialPlanned?.date ??
      todayIsoDate(),
  );
  const initialDuration = existing
    ? durationToHoursMinutes(existing.durationMinutes)
    : suggestedDurationFieldsFromPlannedActivity(initialPlanned);
  const [hours, setHours] = useState(initialDuration.hours);
  const [minutes, setMinutes] = useState(initialDuration.minutes);
  const [classification, setClassification] = useState<MinistryHourClassification>(
    existing?.classification ??
      suggestedClassificationForActivityType(
        linkedActivity?.activityType ?? initialPlanned?.activityType,
      ),
  );
  const [ministryActivityType, setMinistryActivityType] =
    useState<MinistryActivityType>(
      existing?.ministryActivityType ??
        linkedActivity?.activityType ??
        initialPlanned?.activityType ??
        "door_to_door",
    );
  const [description, setDescription] = useState(
    existing?.description ??
      buildDescriptionFromActivity(linkedActivity ?? initialPlanned),
  );

  useEffect(() => {
    if (entrySource !== "planned" || !plannedActivityId) {
      return;
    }
    const activity = getActivity(plannedActivityId);
    if (!activity) {
      return;
    }
    setDate(activity.date);
    setMinistryActivityType(activity.activityType);
    setClassification(suggestedClassificationForActivityType(activity.activityType));
    setDescription(buildDescriptionFromActivity(activity));
    const durationFields = suggestedDurationFieldsFromPlannedActivity(activity);
    setHours(durationFields.hours);
    setMinutes(durationFields.minutes);
  }, [entrySource, plannedActivityId, getActivity]);

  const save = () => {
    const duration = parseHoursMinutesInput(hours, minutes);
    if (!duration.valid || duration.durationMinutes === undefined) {
      Alert.alert("Invalid time", duration.message ?? "Check hours and minutes.");
      return;
    }
    if (
      plannedActivityId &&
      hasHourRecordForPlannedActivity(plannedActivityId) &&
      existing?.plannedActivityId !== plannedActivityId
    ) {
      Alert.alert(
        "Already recorded",
        "This planned activity already has an hour record.",
      );
      return;
    }

    const payload = {
      date: date.trim(),
      classification,
      durationMinutes: duration.durationMinutes,
      ministryActivityType,
      description: description.trim() || undefined,
      plannedActivityId:
        entrySource === "planned" ? plannedActivityId : undefined,
    };

    if (mode === "create") {
      addHourRecord(payload);
      router.back();
      return;
    }

    if (!recordId || !existing) {
      return;
    }
    updateHourRecord(recordId, payload);
    router.back();
  };

  if (mode === "edit" && recordId && !existing) {
    return (
      <View style={styles.missing}>
        <Text style={styles.missingText}>Hour record not found.</Text>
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
      <Text style={styles.title}>
        {mode === "create" ? "Record hours" : "Edit hour record"}
      </Text>
      <Text style={styles.intro}>
        Enter the time you actually spent. Scheduled durations may appear as a
        starting point when both start and end times exist, but you must save
        the record yourself.
      </Text>

      {mode === "create" ? (
        <View style={styles.sourceRow}>
          <SourceChip
            label="Manual entry"
            selected={entrySource === "manual"}
            onPress={() => {
              setEntrySource("manual");
              setPlannedActivityId(undefined);
            }}
          />
          <SourceChip
            label="From planned activity"
            selected={entrySource === "planned"}
            onPress={() => setEntrySource("planned")}
          />
        </View>
      ) : null}

      {entrySource === "planned" ? (
        <View style={styles.section}>
          <Text style={styles.fieldLabel}>Planned activity</Text>
          {mode === "edit" && linkedActivity ? (
            <View style={styles.activityOptionSelected}>
              <Text style={styles.activityTitle}>
                {linkedActivity.title ||
                  getActivityTypeLabel(linkedActivity.activityType)}
              </Text>
              <Text style={styles.activityMeta}>
                {formatPlannerDayLabel(linkedActivity.date)}
              </Text>
            </View>
          ) : null}
          {mode === "edit" && existing?.plannedActivityId && !linkedActivity ? (
            <Text style={styles.hint}>
              Linked activity is no longer available.
            </Text>
          ) : null}
          {mode === "create" && eligibleActivities.length === 0 ? (
            <Text style={styles.hint}>
              No eligible activities. Completed or planned items without an hour
              record will appear here.
            </Text>
          ) : null}
          {mode === "create" && eligibleActivities.length > 0 ? (
            <View style={styles.activityList}>
              {eligibleActivities.map((activity) => {
                const selected = plannedActivityId === activity.id;
                return (
                  <Pressable
                    key={activity.id}
                    onPress={() => setPlannedActivityId(activity.id)}
                    style={[
                      styles.activityOption,
                      selected && styles.activityOptionSelected,
                    ]}
                  >
                    <Text style={styles.activityTitle}>
                      {activity.title || getActivityTypeLabel(activity.activityType)}
                    </Text>
                    <Text style={styles.activityMeta}>
                      {formatPlannerDayLabel(activity.date)}
                      {formatActivityTimeRange(activity)
                        ? ` · ${formatActivityTimeRange(activity)}`
                        : ""}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          ) : null}
        </View>
      ) : null}

      <Field label="Classification">
        <View style={styles.classRow}>
          <ClassificationChip
            label="Service"
            hint="Time in the ministry"
            selected={classification === "service"}
            onPress={() => setClassification("service")}
          />
          <ClassificationChip
            label="Credit"
            hint="Special project or other credit time"
            selected={classification === "credit"}
            onPress={() => setClassification("credit")}
          />
        </View>
      </Field>

      <DatePickerField
        label="Activity date"
        value={date}
        onChange={setDate}
      />

      <Field label="Activity type">
        <View style={styles.chipWrap}>
          {ACTIVITY_TYPE_OPTIONS.map((option) => {
            const selected = ministryActivityType === option.value;
            return (
              <Pressable
                key={option.value}
                onPress={() => setMinistryActivityType(option.value)}
                style={[styles.chip, selected && styles.chipSelected]}
              >
                <Text
                  style={[styles.chipLabel, selected && styles.chipLabelSelected]}
                >
                  {option.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </Field>

      <View style={styles.row}>
        <View style={styles.half}>
          <Field label="Hours">
            <TextInput
              value={hours}
              onChangeText={setHours}
              placeholder="0"
              placeholderTextColor={colors.textMuted}
              keyboardType="number-pad"
              style={styles.input}
            />
          </Field>
        </View>
        <View style={styles.half}>
          <Field label="Minutes">
            <TextInput
              value={minutes}
              onChangeText={setMinutes}
              placeholder="0"
              placeholderTextColor={colors.textMuted}
              keyboardType="number-pad"
              style={styles.input}
            />
          </Field>
        </View>
      </View>

      <Field label="Description (optional)">
        <TextInput
          value={description}
          onChangeText={setDescription}
          placeholder="What you did"
          placeholderTextColor={colors.textMuted}
          multiline
          style={[styles.input, styles.textArea]}
        />
      </Field>

      <PrimaryButton
        label={mode === "create" ? "Save hours" : "Save changes"}
        onPress={save}
      />
      {mode === "edit" && recordId ? (
        <PrimaryButton
          label="Delete record"
          variant="destructive"
          onPress={() => {
            Alert.alert(
              "Delete hour record?",
              "This removes the recorded time only. Planned activities are not deleted.",
              [
                { text: "Cancel", style: "cancel" },
                {
                  text: "Delete",
                  style: "destructive",
                  onPress: () => {
                    deleteHourRecord(recordId);
                    router.back();
                  },
                },
              ],
            );
          }}
        />
      ) : null}
    </ScrollView>
  );
}

function buildDescriptionFromActivity(activity?: PlannedActivity): string {
  if (!activity) {
    return "";
  }
  const parts = [activity.title?.trim(), activity.notes?.trim()].filter(Boolean);
  return parts.join(" — ");
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      {children}
    </View>
  );
}

function SourceChip({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.sourceChip, selected && styles.sourceChipSelected]}
    >
      <Text
        style={[styles.sourceChipLabel, selected && styles.sourceChipLabelSelected]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

function ClassificationChip({
  label,
  hint,
  selected,
  onPress,
}: {
  label: string;
  hint: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.classChip, selected && styles.classChipSelected]}
    >
      <Text style={[styles.classTitle, selected && styles.classTitleSelected]}>
        {label}
      </Text>
      <Text style={[styles.classHint, selected && styles.classHintSelected]}>
        {hint}
      </Text>
    </Pressable>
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
  intro: {
    ...typography.body,
    marginBottom: spacing.xs,
  },
  sourceRow: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  sourceChip: {
    flex: 1,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: spacing.sm,
    alignItems: "center",
  },
  sourceChipSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
  },
  sourceChipLabel: {
    ...typography.caption,
    fontWeight: "600",
    color: colors.textSecondary,
  },
  sourceChipLabelSelected: {
    color: colors.primary,
  },
  section: {
    gap: spacing.sm,
  },
  activityList: {
    gap: spacing.sm,
  },
  activityOption: {
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: spacing.md,
    gap: 4,
  },
  activityOptionSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
  },
  activityTitle: {
    ...typography.cardTitle,
    fontSize: 14,
  },
  activityMeta: {
    ...typography.caption,
  },
  classRow: {
    gap: spacing.sm,
  },
  classChip: {
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: spacing.md,
    gap: 4,
  },
  classChipSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
  },
  classTitle: {
    ...typography.cardTitle,
    fontSize: 14,
  },
  classTitleSelected: {
    color: colors.primary,
  },
  classHint: {
    ...typography.caption,
  },
  classHintSelected: {
    color: colors.textSecondary,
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
  hint: {
    ...typography.caption,
    fontStyle: "italic",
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
    minHeight: 88,
    textAlignVertical: "top",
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