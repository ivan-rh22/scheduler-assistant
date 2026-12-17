import { useRouter } from "expo-router";
import { CloudUpload } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, radius, spacing, typography } from "@/constants/theme";

export function MinistryHeader() {
  const router = useRouter();

  return (
    <View style={styles.wrapper}>
      <View style={styles.topRow}>
        <View style={styles.titles}>
          <Text style={styles.title}>My Ministry</Text>
          <Text style={styles.subtitle}>Organize your ministry activity.</Text>
        </View>
        <Pressable
          onPress={() => router.push("/ministry/data")}
          style={({ pressed }) => [styles.dataIconButton, pressed && styles.dataIconPressed]}
          accessibilityRole="button"
          accessibilityLabel="Import and export ministry data"
          hitSlop={8}
        >
          <CloudUpload color={colors.textMuted} size={22} strokeWidth={2} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: spacing.lg,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.md,
  },
  titles: {
    flex: 1,
    gap: spacing.sm,
  },
  title: {
    ...typography.title,
  },
  subtitle: {
    ...typography.subtitle,
  },
  dataIconButton: {
    marginTop: 2,
    padding: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  dataIconPressed: {
    opacity: 0.85,
    backgroundColor: colors.background,
  },
});