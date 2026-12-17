import { ScrollView, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { colors, spacing } from "@/constants/theme";
import { MinistryDashboardActionTiles } from "@/features/ministry/components/ministry-dashboard-action-tiles";
import { MinistryFeatureOverviewSection } from "@/features/ministry/components/ministry-overview-section";
import { MinistryHeader } from "@/features/ministry/components/ministry-header";
import { UpcomingActivitiesSection } from "@/features/ministry/components/upcoming-activities-section";
import { UpcomingFollowUpsSection } from "@/features/ministry/components/upcoming-follow-ups-section";

export function MinistryDashboard() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + spacing.lg },
      ]}
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
    >
      <MinistryHeader />
      <MinistryFeatureOverviewSection />
      <MinistryDashboardActionTiles />
      <UpcomingFollowUpsSection />
      <UpcomingActivitiesSection />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
});