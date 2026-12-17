export type TerritoryCoordinate = {
  latitude: number;
  longitude: number;
};

export type MapRegion = TerritoryCoordinate & {
  latitudeDelta: number;
  longitudeDelta: number;
};