import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";

import { colors, spacing, typography } from "@/constants/theme";
import { PrimaryButton } from "@/features/territories/components/primary-button";
import { ProgressBar } from "@/features/territories/components/progress-bar";
import { TerritoryMap } from "@/features/territories/components/territory-map";
import {
  useTerritoriesStore,
  useTerritoryProgress,
} from "@/features/territories/context/territories-store";
import type { Territory } from "@/features/territories/types/territory";

type TerritoryDetailsScreenProps = {
  territory: Territory;
};

export function TerritoryDetailsScreen({
  territory,
}: TerritoryDetailsScreenProps) {
  const router = useRouter();
  const { getAddresses, canTurnInTerritory, turnInTerritory } =
    useTerritoriesStore();
  const progress = useTerritoryProgress(territory.id);
  const addresses = getAddresses(territory.id);
  const turnInCheck = canTurnInTerritory(territory.id);
  const isTurnedIn = territory.checkoutStatus === "turned_in";

  const handleTurnIn = () => {
    if (!turnInCheck.allowed) {
      Alert.alert(
        "Territory not ready",
        `${turnInCheck.incompleteCount} address${
          turnInCheck.incompleteCount === 1 ? "" : "es"
        } still need a completed visit outcome (At home or Letter sent). Addresses marked Do not visit are excluded.`,
      );
      return;
    }

    Alert.alert(
      "Turn in territory?",
      "This will mark the territory as turned in for your congregation records (demo only).",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Turn in",
          style: "destructive",
          onPress: () => {
            const success = turnInTerritory(territory.id);
            if (success) {
              Alert.alert("Territory turned in", "Your demo record was updated.");
            }
          },
        },
      ],
    );
  };

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      contentInsetAdjustmentBehavior="automatic"
    >
      <View style={styles.header}>
        <Text style={styles.number}>Territory {territory.number}</Text>
        {territory.name ? (
          <Text style={styles.name}>{territory.name}</Text>
        ) : null}
        <Text style={styles.city}>{territory.city}</Text>
        {isTurnedIn ? (
          <Text style={styles.turnedIn}>
            Turned in{territory.turnedInAt ? ` · ${territory.turnedInAt}` : ""}
          </Text>
        ) : null}
      </View>

      <TerritoryMap
        region={territory.mapRegion}
        boundary={territory.boundary}
        addresses={addresses}
        height={220}
      />

      <View style={styles.stats}>
        <Text style={styles.statsLine}>
          {progress.completed} of {progress.total} addresses completed
        </Text>
        <ProgressBar percentage={progress.percentage} />
        {!turnInCheck.allowed && !isTurnedIn ? (
          <Text style={styles.warning}>
            {turnInCheck.incompleteCount} address
            {turnInCheck.incompleteCount === 1 ? "" : "es"} still need At home or
            Letter sent before turn-in.
          </Text>
        ) : null}
      </View>

      <View style={styles.actions}>
        <PrimaryButton
          label="View addresses"
          onPress={() => {
            router.push({
              pathname: "/territories/[territoryId]/addresses",
              params: { territoryId: territory.id },
            });
          }}
        />
        {!isTurnedIn ? (
          <PrimaryButton
            label="Mark complete / Turn in"
            variant="secondary"
            onPress={handleTurnIn}
          />
        ) : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    gap: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  header: {
    gap: spacing.xs,
  },
  number: {
    ...typography.title,
    fontSize: 24,
  },
  name: {
    ...typography.subtitle,
    fontSize: 16,
  },
  city: {
    ...typography.body,
  },
  turnedIn: {
    ...typography.caption,
    color: colors.successText,
    fontWeight: "600",
  },
  stats: {
    gap: spacing.sm,
  },
  statsLine: {
    ...typography.cardTitle,
    fontSize: 15,
  },
  warning: {
    ...typography.caption,
    color: colors.warningText,
  },
  actions: {
    gap: spacing.sm,
  },
});