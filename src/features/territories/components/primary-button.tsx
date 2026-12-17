import { Pressable, StyleSheet, Text } from "react-native";

import { colors, radius, spacing, typography } from "@/constants/theme";

type PrimaryButtonProps = {
  label: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "destructive";
  compact?: boolean;
};

export function PrimaryButton({
  label,
  onPress,
  variant = "primary",
  compact = false,
}: PrimaryButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        compact && styles.compact,
        variant === "primary" && styles.primary,
        variant === "secondary" && styles.secondary,
        variant === "destructive" && styles.destructive,
        pressed && styles.pressed,
      ]}
    >
      <Text
        style={[
          styles.label,
          compact && styles.compactLabel,
          variant === "primary" && styles.primaryLabel,
          variant === "secondary" && styles.secondaryLabel,
          variant === "destructive" && styles.destructiveLabel,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    alignItems: "center",
  },
  primary: {
    backgroundColor: colors.primary,
  },
  secondary: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pressed: {
    opacity: 0.92,
  },
  label: {
    ...typography.cardTitle,
    fontSize: 15,
  },
  primaryLabel: {
    color: colors.primaryForeground,
  },
  secondaryLabel: {
    color: colors.primary,
  },
  destructive: {
    backgroundColor: colors.dangerText,
  },
  destructiveLabel: {
    color: colors.primaryForeground,
  },
  compact: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
  },
  compactLabel: {
    fontSize: 13,
  },
});