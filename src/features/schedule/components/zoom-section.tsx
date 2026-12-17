import { Copy, Share2 } from "lucide-react-native";
import { Pressable, Share, StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/ui/card";
import { colors, radius, spacing, typography } from "@/constants/theme";
import { MeetingSection } from "@/features/schedule/components/meeting-section";
import type { ZoomDetails } from "@/features/schedule/types";
import { copyText } from "@/features/schedule/utils/clipboard";

type ZoomSectionProps = {
  zoom: ZoomDetails;
};

function CopyField({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={styles.fieldRow}>
        <Text style={styles.fieldValue} selectable>
          {value}
        </Text>
        <Pressable
          accessibilityLabel={`Copy ${label}`}
          onPress={() => {
            void copyText(label, value);
          }}
          style={({ pressed }) => [
            styles.copyButton,
            pressed && styles.copyPressed,
          ]}
        >
          <Copy color={colors.primary} size={18} strokeWidth={2} />
        </Pressable>
      </View>
    </View>
  );
}

export function ZoomSection({ zoom }: ZoomSectionProps) {
  const handleShare = async () => {
    const message = [
      zoom.joinUrl ? `Join: ${zoom.joinUrl}` : undefined,
      `Meeting ID: ${zoom.meetingId}`,
      `Password: ${zoom.password}`,
    ]
      .filter(Boolean)
      .join("\n");

    await Share.share({ message });
  };

  return (
    <Card style={styles.card}>
      <MeetingSection title="Zoom">
        <CopyField label="Meeting ID" value={zoom.meetingId} />
        <CopyField label="Password" value={zoom.password} />
        <Pressable
          onPress={() => {
            void handleShare();
          }}
          style={({ pressed }) => [
            styles.shareButton,
            pressed && styles.sharePressed,
          ]}
        >
          <Share2 color={colors.primaryForeground} size={18} strokeWidth={2} />
          <Text style={styles.shareLabel}>Share meeting details</Text>
        </Pressable>
      </MeetingSection>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.lg,
  },
  field: {
    gap: spacing.xs,
  },
  fieldLabel: {
    ...typography.caption,
    fontWeight: "600",
    color: colors.textSecondary,
  },
  fieldRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  fieldValue: {
    ...typography.body,
    flex: 1,
    fontSize: 15,
    color: colors.textPrimary,
  },
  copyButton: {
    padding: spacing.sm,
    borderRadius: radius.sm,
    backgroundColor: colors.primarySoft,
  },
  copyPressed: {
    opacity: 0.8,
  },
  shareButton: {
    marginTop: spacing.sm,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    backgroundColor: colors.primary,
    borderRadius: radius.sm,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
  },
  sharePressed: {
    opacity: 0.92,
  },
  shareLabel: {
    ...typography.cardTitle,
    fontSize: 15,
    color: colors.primaryForeground,
  },
});