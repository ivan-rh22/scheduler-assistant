import { useRouter } from "expo-router";
import { type ReactNode, useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";

import { colors, radius, spacing, typography } from "@/constants/theme";
import { useMinistryStore } from "@/features/ministry/context/ministry-store";
import { PrimaryButton } from "@/features/territories/components/primary-button";

type ReturnVisitContactFormProps = {
  mode: "create" | "edit";
  contactId?: string;
};

export function ReturnVisitContactForm({
  mode,
  contactId,
}: ReturnVisitContactFormProps) {
  const router = useRouter();
  const { getReturnVisitContact, addReturnVisitContact, updateReturnVisitContact } =
    useMinistryStore();
  const existing =
    mode === "edit" && contactId
      ? getReturnVisitContact(contactId)
      : undefined;

  const [name, setName] = useState(existing?.name ?? "");
  const [address, setAddress] = useState(existing?.address ?? "");
  const [locationDescription, setLocationDescription] = useState(
    existing?.locationDescription ?? "",
  );
  const [phoneNumber, setPhoneNumber] = useState(existing?.phoneNumber ?? "");
  const [preferredLanguage, setPreferredLanguage] = useState(
    existing?.preferredLanguage ?? "",
  );
  const [notes, setNotes] = useState(existing?.notes ?? "");
  const [isBibleStudy, setIsBibleStudy] = useState(
    existing?.isBibleStudy ?? false,
  );

  if (mode === "edit" && contactId && !existing) {
    return (
      <View style={styles.missing}>
        <Text style={styles.missingText}>Contact not found.</Text>
        <PrimaryButton label="Go back" onPress={() => router.back()} />
      </View>
    );
  }

  const save = () => {
    const payload = {
      name: name.trim() || undefined,
      address: address.trim() || undefined,
      locationDescription: locationDescription.trim() || undefined,
      phoneNumber: phoneNumber.trim() || undefined,
      preferredLanguage: preferredLanguage.trim() || undefined,
      notes: notes.trim() || undefined,
      isBibleStudy,
    };

    const hasAnyDetail =
      payload.name ||
      payload.address ||
      payload.locationDescription ||
      payload.phoneNumber ||
      payload.notes;
    if (!hasAnyDetail) {
      Alert.alert(
        "Add a little detail",
        "Enter at least a name, address, location, phone, or note.",
      );
      return;
    }

    if (mode === "create") {
      const id = addReturnVisitContact(payload);
      router.replace({
        pathname: "/ministry/return-visits/[contactId]",
        params: { contactId: id },
      });
      return;
    }

    if (!contactId) {
      return;
    }
    updateReturnVisitContact(contactId, payload);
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
        {mode === "create" ? "Add return visit" : "Edit contact"}
      </Text>
      <Text style={styles.subtitle}>
        Only fill in what you know. You can update this later.
      </Text>

      <Field label="Name (optional)">
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Person or household"
          placeholderTextColor={colors.textMuted}
          style={styles.input}
        />
      </Field>
      <Field label="Address (optional)">
        <TextInput
          value={address}
          onChangeText={setAddress}
          placeholder="Street address"
          placeholderTextColor={colors.textMuted}
          style={styles.input}
        />
      </Field>
      <Field label="Location description (optional)">
        <TextInput
          value={locationDescription}
          onChangeText={setLocationDescription}
          placeholder="e.g. works at…, near…"
          placeholderTextColor={colors.textMuted}
          style={styles.input}
        />
      </Field>
      <Field label="Phone (optional)">
        <TextInput
          value={phoneNumber}
          onChangeText={setPhoneNumber}
          placeholder="Phone number"
          placeholderTextColor={colors.textMuted}
          keyboardType="phone-pad"
          style={styles.input}
        />
      </Field>
      <Field label="Preferred language (optional)">
        <TextInput
          value={preferredLanguage}
          onChangeText={setPreferredLanguage}
          placeholder="English, Spanish…"
          placeholderTextColor={colors.textMuted}
          style={styles.input}
        />
      </Field>
      <Field label="Notes (optional)">
        <TextInput
          value={notes}
          onChangeText={setNotes}
          placeholder="Initial conversation notes"
          placeholderTextColor={colors.textMuted}
          multiline
          style={[styles.input, styles.textArea]}
        />
      </Field>

      <View style={styles.switchRow}>
        <View style={styles.switchText}>
          <Text style={styles.switchLabel}>Bible study</Text>
          <Text style={styles.switchHint}>
            Personal designation for tracking studies
          </Text>
        </View>
        <Switch
          value={isBibleStudy}
          onValueChange={setIsBibleStudy}
          trackColor={{ true: colors.primary, false: colors.border }}
        />
      </View>

      <PrimaryButton
        label={mode === "create" ? "Save contact" : "Save changes"}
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
    minHeight: 96,
    textAlignVertical: "top",
  },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
    paddingVertical: spacing.sm,
  },
  switchText: {
    flex: 1,
    gap: 2,
  },
  switchLabel: {
    ...typography.cardTitle,
    fontSize: 15,
  },
  switchHint: {
    ...typography.caption,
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