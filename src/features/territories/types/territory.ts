import type { MapRegion, TerritoryCoordinate } from "@/features/territories/types/geo";

export type TerritoryCategory = "personal" | "group" | "congregation";

export type TerritoryCheckoutStatus = "checked_out" | "turned_in";

export type Territory = {
  id: string;
  number: string;
  name?: string;
  city: string;
  category: TerritoryCategory;
  boundary: TerritoryCoordinate[];
  mapRegion: MapRegion;
  checkoutStatus: TerritoryCheckoutStatus;
  turnedInAt?: string;
};