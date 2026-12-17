import { useEffect, useRef } from "react";
import { StyleSheet, View } from "react-native";
import MapView, {
  type MapPressEvent,
  Marker,
  Polygon,
  type Region,
} from "react-native-maps";

import { colors, radius } from "@/constants/theme";
import type { TerritoryAddress } from "@/features/territories/types/address";
import type { TerritoryCoordinate } from "@/features/territories/types/geo";

type TerritoryMapProps = {
  region: Region;
  boundary: TerritoryCoordinate[];
  addresses: TerritoryAddress[];
  selectedAddressId?: string | null;
  onAddressPress?: (addressId: string) => void;
  onCoordinatePress?: (coordinate: TerritoryCoordinate) => void;
  height?: number;
};

export function TerritoryMap({
  region,
  boundary,
  addresses,
  selectedAddressId,
  onAddressPress,
  onCoordinatePress,
  height = 280,
}: TerritoryMapProps) {
  const mapRef = useRef<MapView>(null);

  useEffect(() => {
    if (!selectedAddressId || !mapRef.current) {
      return;
    }
    const selected = addresses.find(
      (address) => address.id === selectedAddressId,
    );
    if (!selected) {
      return;
    }
    mapRef.current.animateToRegion(
      {
        ...selected.coordinate,
        latitudeDelta: region.latitudeDelta * 0.65,
        longitudeDelta: region.longitudeDelta * 0.65,
      },
      250,
    );
  }, [addresses, region.latitudeDelta, region.longitudeDelta, selectedAddressId]);

  const handlePress = (event: MapPressEvent) => {
    if (!onCoordinatePress) {
      return;
    }
    onCoordinatePress(event.nativeEvent.coordinate);
  };

  return (
    <View style={[styles.wrapper, { height }]}>
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={region}
        onPress={onCoordinatePress ? handlePress : undefined}
      >
        {boundary.length >= 3 ? (
          <Polygon
            coordinates={boundary}
            strokeColor={colors.primary}
            fillColor="rgba(29, 78, 216, 0.12)"
            strokeWidth={2}
          />
        ) : null}
        {addresses.map((address) => {
          const selected = address.id === selectedAddressId;
          return (
            <Marker
              key={address.id}
              coordinate={address.coordinate}
              pinColor={selected ? colors.primary : undefined}
              onPress={() => {
                onAddressPress?.(address.id);
              }}
            />
          );
        })}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: radius.md,
    overflow: "hidden",
    backgroundColor: colors.borderMuted,
  },
  map: {
    width: "100%",
    height: "100%",
  },
});