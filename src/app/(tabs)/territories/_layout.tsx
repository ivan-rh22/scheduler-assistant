import { Stack } from "expo-router/stack";

import { TerritoriesStoreProvider } from "@/features/territories/context/territories-store";

export default function TerritoriesLayout() {
  return (
    <TerritoriesStoreProvider>
      <Stack
        screenOptions={{
          contentStyle: { backgroundColor: "#F4F6F9" },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen
          name="[territoryId]/index"
          options={{ title: "Territory" }}
        />
        <Stack.Screen
          name="[territoryId]/addresses"
          options={{ title: "Addresses" }}
        />
        <Stack.Screen
          name="[territoryId]/addresses/[addressId]"
          options={{ title: "Address" }}
        />
        <Stack.Screen
          name="[territoryId]/add-address"
          options={{ title: "Add address" }}
        />
      </Stack>
    </TerritoriesStoreProvider>
  );
}