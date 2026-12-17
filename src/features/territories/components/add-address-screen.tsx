import * as Location from "expo-location";
import { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useRouter } from "expo-router";

import { colors, radius, spacing, typography } from "@/constants/theme";
import { PrimaryButton } from "@/features/territories/components/primary-button";
import { TerritoryMap } from "@/features/territories/components/territory-map";
import { useTerritoriesStore } from "@/features/territories/context/territories-store";
import type { Territory } from "@/features/territories/types/territory";
import type { TerritoryCoordinate } from "@/features/territories/types/geo";

type AddMode = "current" | "manual";

type AddAddressScreenProps = {
  territory: Territory;
};

const defaultCoordinate = (territory: Territory): TerritoryCoordinate => ({
  latitude: territory.mapRegion.latitude,
  longitude: territory.mapRegion.longitude,
});

export function AddAddressScreen({ territory }: AddAddressScreenProps) {
  const router = useRouter();
  const { addAddress, getAddresses } = useTerritoriesStore();
  const [mode, setMode] = useState<AddMode>("manual");
  const [streetAddress, setStreetAddress] = useState("");
  const [residentName, setResidentName] = useState("");
  const [notes, setNotes] = useState("");
  const [coordinate, setCoordinate] = useState<TerritoryCoordinate>(
    defaultCoordinate(territory),
  );
  const [latInput, setLatInput] = useState(String(coordinate.latitude));
  const [lngInput, setLngInput] = useState(String(coordinate.longitude));

  const previewAddresses = getAddresses(territory.id);

  const syncCoordinateInputs = (next: TerritoryCoordinate) => {
    setCoordinate(next);
    setLatInput(String(next.latitude));
    setLngInput(String(next.longitude));
  };

  const useCurrentLocation = async () => {
    setMode("current");
    const permission = await Location.requestForegroundPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(
        "Location permission denied",
        "You can still add an address manually or tap the map to choose coordinates.",
      );
      return;
    }

    const position = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
    });
    syncCoordinateInputs({
      latitude: position.coords.latitude,
      longitude: position.coords.longitude,
    });
  };

  const applyManualCoordinates = () => {
    const latitude = Number.parseFloat(latInput);
    const longitude = Number.parseFloat(lngInput);
    if (Number.isNaN(latitude) || Number.isNaN(longitude)) {
      Alert.alert("Invalid coordinates", "Enter valid latitude and longitude.");
      return;
    }
    syncCoordinateInputs({ latitude, longitude });
  };

  const saveAddress = () => {
    const trimmedStreet = streetAddress.trim();
    if (!trimmedStreet) {
      Alert.alert("Address required", "Enter the street address.");
      return;
    }

    addAddress(territory.id, {
      streetAddress: trimmedStreet,
      residentName: residentName.trim() || undefined,
      notes: notes.trim() || undefined,
      coordinate,
      visitOutcome: "not_visited",
      notHomeAttempts: 0,
      visitHistory: [],
      doNotVisit: false,
    });

    router.back();
  };

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      contentInsetAdjustmentBehavior="automatic"
    >
      <Text style={styles.title}>Add address</Text>
      <Text style={styles.subtitle}>
        Territory {territory.number}
        {territory.name ? ` · ${territory.name}` : ""}
      </Text>

      <View style={styles.modeRow}>
        <PrimaryButton
          label="Use current location"
          variant={mode === "current" ? "primary" : "secondary"}
          onPress={() => {
            void useCurrentLocation();
          }}
        />
        <PrimaryButton
          label="Enter manually"
          variant={mode === "manual" ? "primary" : "secondary"}
          onPress={() => {
            setMode("manual");
          }}
        />
      </View>

      <TerritoryMap
        region={{
          ...territory.mapRegion,
          ...coordinate,
          latitudeDelta: territory.mapRegion.latitudeDelta * 0.7,
          longitudeDelta: territory.mapRegion.longitudeDelta * 0.7,
        }}
        boundary={territory.boundary}
        addresses={[
          ...previewAddresses,
          {
            id: "draft-pin",
            territoryId: territory.id,
            streetAddress: streetAddress || "New address",
            coordinate,
            visitOutcome: "not_visited",
            notHomeAttempts: 0,
            visitHistory: [],
            doNotVisit: false,
          },
        ]}
        selectedAddressId="draft-pin"
        height={260}
        onCoordinatePress={(next) => {
          syncCoordinateInputs(next);
        }}
      />
      <Text style={styles.mapHint}>Tap the map to adjust the pin location.</Text>

      <View style={styles.field}>
        <Text style={styles.label}>Street address</Text>
        <TextInput
          style={styles.input}
          value={streetAddress}
          onChangeText={setStreetAddress}
          placeholder="Required"
          placeholderTextColor={colors.textMuted}
        />
      </View>

      <View style={styles.coordRow}>
        <View style={styles.coordField}>
          <Text style={styles.label}>Latitude</Text>
          <TextInput
            style={styles.input}
            value={latInput}
            onChangeText={setLatInput}
            keyboardType="numeric"
          />
        </View>
        <View style={styles.coordField}>
          <Text style={styles.label}>Longitude</Text>
          <TextInput
            style={styles.input}
            value={lngInput}
            onChangeText={setLngInput}
            keyboardType="numeric"
          />
        </View>
      </View>
      <PrimaryButton
        label="Apply coordinates"
        variant="secondary"
        onPress={applyManualCoordinates}
      />

      <View style={styles.field}>
        <Text style={styles.label}>Resident name (optional)</Text>
        <TextInput
          style={styles.input}
          value={residentName}
          onChangeText={setResidentName}
          placeholderTextColor={colors.textMuted}
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Notes (optional)</Text>
        <TextInput
          style={[styles.input, styles.multiline]}
          value={notes}
          onChangeText={setNotes}
          multiline
          placeholderTextColor={colors.textMuted}
        />
      </View>

      <PrimaryButton label="Save address" onPress={saveAddress} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    gap: spacing.md,
    paddingBottom: spacing.xxl,
  },
  title: {
    ...typography.title,
    fontSize: 24,
  },
  subtitle: {
    ...typography.caption,
    marginTop: -spacing.sm,
  },
  modeRow: {
    gap: spacing.sm,
  },
  mapHint: {
    ...typography.caption,
    marginTop: -spacing.sm,
  },
  field: {
    gap: spacing.xs,
  },
  label: {
    ...typography.caption,
    fontWeight: "600",
    color: colors.textSecondary,
  },
  input: {
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    ...typography.body,
    fontSize: 15,
    color: colors.textPrimary,
  },
  multiline: {
    minHeight: 80,
    textAlignVertical: "top",
  },
  coordRow: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  coordField: {
    flex: 1,
    gap: spacing.xs,
  },
});