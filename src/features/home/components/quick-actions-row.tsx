import { BookOpen, Megaphone } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, radius, spacing, typography } from "@/constants/theme";

type QuickActionProps = {
  label: string;
  Icon: typeof BookOpen;
  onPress: () => void;
};

function QuickAction({ label, Icon, onPress }: QuickActionProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.action,
        pressed && styles.actionPressed,
      ]}
    >
      <View style={styles.iconWrap}>
        <Icon color={colors.primary} size={22} strokeWidth={2} />
      </View>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

export function QuickActionsRow() {
  return (
    <View style={styles.row}>
      <QuickAction
        label="Request Literature"
        Icon={BookOpen}
        onPress={() => {}}
      />
      <QuickAction
        label="Announcements"
        Icon={Megaphone}
        onPress={() => {}}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  action: {
    flex: 1,
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: spacing.sm,
    minHeight: 88,
    justifyContent: "space-between",
  },
  actionPressed: {
    opacity: 0.92,
  },
  iconWrap: {
    alignSelf: "flex-start",
    backgroundColor: colors.primaryForeground,
    borderRadius: radius.sm,
    padding: spacing.sm,
  },
  label: {
    ...typography.cardTitle,
    fontSize: 15,
    color: colors.primaryForeground,
  },
});