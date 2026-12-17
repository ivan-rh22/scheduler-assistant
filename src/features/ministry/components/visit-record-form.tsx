import { useRouter } from "expo-router";
import { type ReactNode, useMemo, useState } from "react";
import {
  Alert,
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
import {
  combineVisitDateTime,
  defaultVisitTimeLabel,
  formatVisitedDate,
  formatVisitedTime,
  getContactDisplayName,
} from "@/features/ministry/utils/return-visit-display";
import { toIsoDate } from "@/features/ministry/utils/week-utils";
import { PrimaryButton } from "@/features/territories/components/primary-button";

type VisitRecordFormProps = {
  contactId: string;
  mode: "create" | "edit";
  visitId?: string;
};

export function VisitRecordForm({
  contactId,
  mode,
  visitId,
}: VisitRecordFormProps) {
  const router = useRouter();
  const {
    getReturnVisitContact,
    recordReturnVisit,
    updateReturnVisitEntry,
  } = useMinistryStore();
  const contact = getReturnVisitContact(contactId);
  const existingVisit =
    mode === "edit" && visitId
      ? contact?.visits.find((visit) => visit.id === visitId)
      : undefined;

  const initialDate = useMemo(() => {
    if (existingVisit) {
      return toIsoDate(new Date(existingVisit.visitedAt));
    }
    return todayIsoDate();
  }, [existingVisit]);

  const [visitDate, setVisitDate] = useState(initialDate);
  const [visitTime, setVisitTime] = useState(
    existingVisit
      ? formatVisitedTime(existingVisit.visitedAt)
      : defaultVisitTimeLabel(),
  );
  const [duration, setDuration] = useState(
    existingVisit?.durationMinutes !== undefined
      ? String(existingVisit.durationMinutes)
      : "",
  );
  const [discussionNotes, setDiscussionNotes] = useState(
    existingVisit?.discussionNotes ?? "",
  );
  const [nextFollowUpDate, setNextFollowUpDate] = useState(
    existingVisit?.nextFollowUpDate ?? "",
  );

  if (!contact) {
    return (
      <View style={styles.missing}>
        <Text style={styles.missingText}>Contact not found.</Text>
        <PrimaryButton label="Go back" onPress={() => router.back()} />
      </View>
    );
  }

  if (mode === "edit" && visitId && !existingVisit) {
    return (
      <View style={styles.missing}>
        <Text style={styles.missingText}>Visit not found.</Text>
        <PrimaryButton label="Go back" onPress={() => router.back()} />
      </View>
    );
  }

  const save = () => {
    const durationMinutes = duration.trim()
      ? Number.parseInt(duration.trim(), 10)
      : undefined;
    if (duration.trim() && Number.isNaN(durationMinutes)) {
      Alert.alert("Invalid duration", "Enter minutes as a number.");
      return;
    }

    const visitedAt = combineVisitDateTime(visitDate.trim(), visitTime);
    const payload = {
      visitedAt,
      durationMinutes,
      discussionNotes: discussionNotes.trim() || undefined,
      nextFollowUpDate: nextFollowUpDate.trim() || undefined,
    };

    if (mode === "create") {
      recordReturnVisit(contactId, payload);
      router.back();
      return;
    }

    if (!visitId) {
      return;
    }
    updateReturnVisitEntry(contactId, visitId, payload);
    router.back();
  };

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      contentInsetAdjustmentBehavior="automatic"
    >
      <Text style={styles.title}>
        {mode === "create" ? "Record visit" : "Edit visit"}
      </Text>
      <Text style={styles.subtitle}>{getContactDisplayName(contact)}</Text>

      <DatePickerField
        label="Visit date"
        value={visitDate}
        onChange={setVisitDate}
      />
      <Field label="Visit time">
        <TextInput
          value={visitTime}
          onChangeText={setVisitTime}
          placeholder="2:30 PM"
          placeholderTextColor={colors.textMuted}
          style={styles.input}
        />
      </Field>
      <Field label="Duration in minutes (optional)">
        <TextInput
          value={duration}
          onChangeText={setDuration}
          placeholder="30"
          placeholderTextColor={colors.textMuted}
          keyboardType="number-pad"
          style={styles.input}
        />
      </Field>
      <Field label="What was discussed">
        <TextInput
          value={discussionNotes}
          onChangeText={setDiscussionNotes}
          placeholder="Conversation notes"
          placeholderTextColor={colors.textMuted}
          multiline
          style={[styles.input, styles.textArea]}
        />
      </Field>
      <DatePickerField
        label="Next follow-up date (optional)"
        value={nextFollowUpDate}
        onChange={setNextFollowUpDate}
        optional
        emptyLabel="No follow-up scheduled"
      />

      {mode === "edit" && existingVisit ? (
        <Text style={styles.originalMeta}>
          Originally recorded {formatVisitedDate(existingVisit.visitedAt)} at{" "}
          {formatVisitedTime(existingVisit.visitedAt)}
        </Text>
      ) : null}

      <PrimaryButton
        label={mode === "create" ? "Save visit" : "Save changes"}
        onPress={save}
      />
    </ScrollView>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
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
    minHeight: 120,
    textAlignVertical: "top",
  },
  originalMeta: {
    ...typography.caption,
    fontStyle: "italic",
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