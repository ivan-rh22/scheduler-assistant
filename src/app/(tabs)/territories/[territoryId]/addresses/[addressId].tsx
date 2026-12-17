import { Stack, useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

import { colors, spacing, typography } from "@/constants/theme";
import { AddressDetailScreen } from "@/features/territories/components/address-detail-screen";
import { useTerritoriesStore } from "@/features/territories/context/territories-store";

export default function AddressDetailRoute() {
  const { territoryId, addressId } = useLocalSearchParams<{
    territoryId: string;
    addressId: string;
  }>();
  const { getAddress } = useTerritoriesStore();
  const address =
    territoryId && addressId ? getAddress(territoryId, addressId) : undefined;

  if (!territoryId || !address) {
    return (
      <View style={styles.missing}>
        <Text style={styles.missingText}>Address not found.</Text>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: "Address details" }} />
      <AddressDetailScreen territoryId={territoryId} addressId={addressId} />
    </>
  );
}

const styles = StyleSheet.create({
  missing: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.background,
    padding: spacing.lg,
  },
  missingText: {
    ...typography.body,
  },
});