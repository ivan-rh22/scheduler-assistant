import type { ReactNode } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

import { colors, spacing, typography } from "@/constants/theme";
import { useMinistryStore } from "@/features/ministry/context/ministry-store";

export function MinistryStoreHydrationGate({ children }: { children: ReactNode }) {
  const { isHydrated } = useMinistryStore();

  if (!isHydrated) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingLabel}>Loading your ministry data…</Text>
      </View>
    );
  }

  return children;
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xl,
    gap: spacing.md,
  },
  loadingLabel: {
    ...typography.body,
    color: colors.textSecondary,
  },
});