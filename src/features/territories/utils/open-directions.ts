import { Linking, Platform } from "react-native";

import type { TerritoryCoordinate } from "@/features/territories/types/geo";

export async function openDirectionsTo(
  coordinate: TerritoryCoordinate,
  label?: string,
): Promise<void> {
  const { latitude, longitude } = coordinate;
  const encodedLabel = encodeURIComponent(label ?? `${latitude},${longitude}`);

  const url =
    Platform.OS === "ios"
      ? `http://maps.apple.com/?daddr=${latitude},${longitude}&q=${encodedLabel}`
      : `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;

  await Linking.openURL(url);
}