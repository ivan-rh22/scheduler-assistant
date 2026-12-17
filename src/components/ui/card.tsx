import { type ReactNode } from "react";
import {
  Pressable,
  type StyleProp,
  StyleSheet,
  View,
  type ViewStyle,
} from "react-native";

import { colors, radius, spacing } from "@/constants/theme";

type CardProps = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  emphasized?: boolean;
  onPress?: () => void;
};

export function Card({ children, style, emphasized, onPress }: CardProps) {
  const content = (
    <View
      style={[
        styles.card,
        emphasized && styles.emphasized,
        style,
      ]}
    >
      {children}
    </View>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => pressed && styles.pressed}
      >
        {content}
      </Pressable>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  emphasized: {
    backgroundColor: colors.primarySoft,
    borderWidth: 1,
    borderColor: "#BFDBFE",
  },
  pressed: {
    opacity: 0.85,
  },
});