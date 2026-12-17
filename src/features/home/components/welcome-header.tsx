import { StyleSheet, Text, View } from "react-native";

import { spacing, typography } from "@/constants/theme";
import { getTimeOfDayGreeting } from "@/features/home/utils/greeting";

export function WelcomeHeader() {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.greeting}>{getTimeOfDayGreeting()}</Text>
      <Text style={styles.subtitle}>Here&apos;s what&apos;s happening today.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.xs,
    marginBottom: spacing.lg,
  },
  greeting: {
    ...typography.title,
  },
  subtitle: {
    ...typography.subtitle,
    fontSize: 16,
  },
});