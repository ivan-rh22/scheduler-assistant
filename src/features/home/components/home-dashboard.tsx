import { ScrollView, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { colors, spacing } from "@/constants/theme";
import {
  assignedTerritories,
  ministryReports,
  upcomingAssignments,
  upcomingEvents,
} from "@/features/home/data/mock-home-data";
import { AssignedTerritoriesSection } from "@/features/home/components/assigned-territories-section";
import { MinistryOverviewSection } from "@/features/home/components/ministry-overview-section";
import { QuickActionsRow } from "@/features/home/components/quick-actions-row";
import { UpcomingAssignmentsSection } from "@/features/home/components/upcoming-assignments-section";
import { UpcomingEventsSection } from "@/features/home/components/upcoming-events-section";
import { WelcomeHeader } from "@/features/home/components/welcome-header";

export function HomeDashboard() {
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
      <WelcomeHeader />
      <QuickActionsRow />
      <MinistryOverviewSection reports={ministryReports} />
      <UpcomingAssignmentsSection assignments={upcomingAssignments} />
      <UpcomingEventsSection events={upcomingEvents} />
      <AssignedTerritoriesSection territories={assignedTerritories} />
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