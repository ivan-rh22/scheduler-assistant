import { ChevronRight } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, radius, spacing, typography } from "@/constants/theme";
import type { Territory } from "@/features/territories/types/territory";

type TerritoryListItemProps = {
  territory: Territory;
  onPress: () => void;
};

export function TerritoryListItem({ territory, onPress }: TerritoryListItemProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <View style={styles.body}>
        <Text style={styles.number}>Territory {territory.number}</Text>
        {territory.name ? (
          <Text style={styles.name}>{territory.name}</Text>
        ) : null}
        <Text style={styles.city}>{territory.city}</Text>
        {territory.checkoutStatus === "turned_in" ? (
          <Text style={styles.turnedIn}>Turned in</Text>
        ) : null}
      </View>
      <ChevronRight color={colors.textMuted} size={20} strokeWidth={2} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 4,
    marginBottom: spacing.sm,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  pressed: {
    opacity: 0.9,
  },
  body: {
    flex: 1,
    gap: 2,
  },
  number: {
    ...typography.cardTitle,
    fontSize: 15,
  },
  name: {
    ...typography.body,
    fontSize: 14,
  },
  city: {
    ...typography.caption,
  },
  turnedIn: {
    ...typography.label,
    fontSize: 11,
    color: colors.successText,
    marginTop: 2,
  },
});