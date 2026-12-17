import { Tabs } from "expo-router";
import {
  CalendarDays,
  HandHeart,
  Home,
  Map,
} from "lucide-react-native";
import { type ColorValue, StyleSheet } from "react-native";

import { colors, tabBar, typography } from "@/constants/theme";

type TabIconProps = {
  color: ColorValue;
  Icon: typeof Home;
};

function TabIcon({ Icon, color }: TabIconProps) {
  return <Icon size={tabBar.iconSize} color={color} strokeWidth={2} />;
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.tabActive,
        tabBarInactiveTintColor: colors.tabInactive,
        tabBarLabelStyle: {
          fontSize: typography.label.fontSize,
          fontWeight: typography.label.fontWeight,
        },
        tabBarStyle: {
          backgroundColor: colors.tabBar,
          borderTopColor: colors.border,
          borderTopWidth: StyleSheet.hairlineWidth,
          paddingTop: 4,
        },
        tabBarItemStyle: {
          paddingVertical: 2,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => <TabIcon Icon={Home} color={color} />,
        }}
      />
      <Tabs.Screen
        name="schedule"
        options={{
          title: "Schedule",
          tabBarIcon: ({ color }) => (
            <TabIcon Icon={CalendarDays} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="territories"
        options={{
          title: "Territories",
          tabBarIcon: ({ color }) => <TabIcon Icon={Map} color={color} />,
        }}
      />
      <Tabs.Screen
        name="ministry"
        options={{
          title: "Ministry",
          tabBarIcon: ({ color }) => <TabIcon Icon={HandHeart} color={color} />,
        }}
      />
    </Tabs>
  );
}