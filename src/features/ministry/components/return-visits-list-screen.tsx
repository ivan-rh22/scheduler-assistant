import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Search, UserPlus } from "lucide-react-native";

import { colors, radius, spacing, typography } from "@/constants/theme";
import { ReturnVisitListItem } from "@/features/ministry/components/return-visit-list-item";
import { useMinistryStore } from "@/features/ministry/context/ministry-store";
import { PrimaryButton } from "@/features/territories/components/primary-button";

type ListFilter = "all" | "bible_studies";

export function ReturnVisitsListScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { listReturnVisitContacts } = useMinistryStore();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<ListFilter>("all");

  const contacts = useMemo(
    () =>
      listReturnVisitContacts({
        bibleStudiesOnly: filter === "bible_studies",
        search,
      }),
    [listReturnVisitContacts, filter, search],
  );

  return (
    <View style={styles.flex}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + spacing.xl },
        ]}
        keyboardShouldPersistTaps="handled"
        contentInsetAdjustmentBehavior="automatic"
      >
        <View style={styles.searchWrap}>
          <Search color={colors.textMuted} size={18} strokeWidth={2} />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search name or address"
            placeholderTextColor={colors.textMuted}
            style={styles.searchInput}
            autoCapitalize="words"
            autoCorrect={false}
            clearButtonMode="while-editing"
          />
        </View>

        <View style={styles.filterRow}>
          <FilterChip
            label="All"
            selected={filter === "all"}
            onPress={() => setFilter("all")}
          />
          <FilterChip
            label="Bible studies"
            selected={filter === "bible_studies"}
            onPress={() => setFilter("bible_studies")}
          />
        </View>

        {contacts.length === 0 ? (
          <View style={styles.empty}>
            <UserPlus color={colors.textMuted} size={32} strokeWidth={1.75} />
            <Text style={styles.emptyTitle}>
              {filter === "bible_studies"
                ? "No Bible studies yet"
                : "No return visits yet"}
            </Text>
            <Text style={styles.emptyBody}>
              Save contacts you want to revisit, even with just a name or location.
            </Text>
            <PrimaryButton
              label="Add return visit"
              onPress={() => router.push("/ministry/return-visits/new")}
            />
          </View>
        ) : (
          <View style={styles.list}>
            {contacts.map((contact) => (
              <ReturnVisitListItem
                key={contact.id}
                contact={contact}
                onPress={() =>
                  router.push({
                    pathname: "/ministry/return-visits/[contactId]",
                    params: { contactId: contact.id },
                  })
                }
              />
            ))}
          </View>
        )}
      </ScrollView>
      {contacts.length > 0 ? (
        <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.sm }]}>
          <PrimaryButton
            label="Add return visit"
            onPress={() => router.push("/ministry/return-visits/new")}
          />
        </View>
      ) : null}
    </View>
  );
}

function FilterChip({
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
      style={[styles.chip, selected && styles.chipSelected]}
    >
      <Text style={[styles.chipLabel, selected && styles.chipLabelSelected]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  searchWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  searchInput: {
    flex: 1,
    ...typography.body,
    fontSize: 15,
    color: colors.textPrimary,
    paddingVertical: 4,
  },
  filterRow: {
    flexDirection: "row",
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
  list: {
    gap: spacing.sm,
  },
  empty: {
    alignItems: "center",
    gap: spacing.sm,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.md,
  },
  emptyTitle: {
    ...typography.cardTitle,
    marginTop: spacing.sm,
  },
  emptyBody: {
    ...typography.body,
    textAlign: "center",
    marginBottom: spacing.sm,
  },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
});