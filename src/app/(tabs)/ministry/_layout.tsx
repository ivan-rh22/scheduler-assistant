import { Stack } from "expo-router/stack";

import { MinistryStoreProvider } from "@/features/ministry/context/ministry-store";
import { MinistryStoreHydrationGate } from "@/features/ministry/context/ministry-store-hydration";

export default function MinistryLayout() {
  return (
    <MinistryStoreProvider>
      <MinistryStoreHydrationGate>
      <Stack
        screenOptions={{
          contentStyle: { backgroundColor: "#F4F6F9" },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="planner" options={{ title: "Weekly planner" }} />
        <Stack.Screen name="activity/new" options={{ title: "New activity" }} />
        <Stack.Screen
          name="activity/[activityId]/index"
          options={{ title: "Activity" }}
        />
        <Stack.Screen
          name="activity/[activityId]/edit"
          options={{ title: "Edit activity" }}
        />
        <Stack.Screen
          name="return-visits/index"
          options={{ title: "Return visits" }}
        />
        <Stack.Screen name="return-visits/new" options={{ title: "Add contact" }} />
        <Stack.Screen
          name="return-visits/[contactId]/index"
          options={{ title: "Return visit" }}
        />
        <Stack.Screen
          name="return-visits/[contactId]/edit"
          options={{ title: "Edit contact" }}
        />
        <Stack.Screen
          name="return-visits/[contactId]/record-visit"
          options={{ title: "Record visit" }}
        />
        <Stack.Screen
          name="return-visits/[contactId]/visits/[visitId]/edit"
          options={{ title: "Edit visit" }}
        />
        <Stack.Screen name="hours/index" options={{ title: "Hour records" }} />
        <Stack.Screen name="hours/record" options={{ title: "Record hours" }} />
        <Stack.Screen name="hours/month" options={{ title: "Monthly report" }} />
        <Stack.Screen
          name="hours/[recordId]/edit"
          options={{ title: "Edit hour record" }}
        />
        <Stack.Screen name="data" options={{ title: "Data management" }} />
      </Stack>
      </MinistryStoreHydrationGate>
    </MinistryStoreProvider>
  );
}