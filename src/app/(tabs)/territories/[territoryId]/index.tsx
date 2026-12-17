import { Stack, useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

import { colors, spacing, typography } from "@/constants/theme";
import { TerritoryDetailsScreen } from "@/features/territories/components/territory-details-screen";
import { useTerritoriesStore } from "@/features/territories/context/territories-store";

export default function TerritoryDetailsRoute() {
  const { territoryId } = useLocalSearchParams<{ territoryId: string }>();
  const { getTerritory } = useTerritoriesStore();
  const territory = territoryId ? getTerritory(territoryId) : undefined;

  if (!territory) {
    return (
      <View style={styles.missing}>
        <Text style={styles.missingText}>Territory not found.</Text>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: territory.name
            ? `${territory.number} · ${territory.name}`
            : `Territory ${territory.number}`,
        }}
      />
      <TerritoryDetailsScreen territory={territory} />
    </>
  );
}

const styles = StyleSheet.create({
  missing: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.background,
    padding: spacing.lg,
  },
  missingText: {
    ...typography.body,
  },
});