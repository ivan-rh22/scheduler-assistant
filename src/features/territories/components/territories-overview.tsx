import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

import { colors, spacing, typography } from "@/constants/theme";
import { TerritoryListItem } from "@/features/territories/components/territory-list-item";
import { useTerritoriesStore } from "@/features/territories/context/territories-store";
import type { TerritoryCategory } from "@/features/territories/types/territory";

const sectionTitles: Record<TerritoryCategory, string> = {
  personal: "Personal / Family Territories",
  group: "Group Territories",
  congregation: "Congregation Territories",
};

const sectionOrder: TerritoryCategory[] = [
  "personal",
  "group",
  "congregation",
];

export function TerritoriesOverview() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { territories } = useTerritoriesStore();

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + spacing.lg },
      ]}
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>Territories</Text>

      {sectionOrder.map((category) => {
        const items = territories.filter(
          (territory) => territory.category === category,
        );
        if (items.length === 0) {
          return null;
        }

        return (
          <View key={category} style={styles.section}>
            <Text style={styles.sectionTitle}>{sectionTitles[category]}</Text>
            {items.map((territory) => (
              <TerritoryListItem
                key={territory.id}
                territory={territory}
                onPress={() => {
                  router.push({
                    pathname: "/territories/[territoryId]",
                    params: { territoryId: territory.id },
                  });
                }}
              />
            ))}
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  title: {
    ...typography.title,
    marginBottom: spacing.lg,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.sectionTitle,
    fontSize: 16,
    marginBottom: spacing.md,
  },
});