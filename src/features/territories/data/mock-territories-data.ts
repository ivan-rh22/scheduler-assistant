import type { TerritoryAddress } from "@/features/territories/types/address";
import type { Territory } from "@/features/territories/types/territory";

const region42A = {
  latitude: 33.0198,
  longitude: -96.6989,
  latitudeDelta: 0.018,
  longitudeDelta: 0.018,
};

export const initialTerritories: Territory[] = [
  {
    id: "territory-42a",
    number: "42-A",
    name: "Legacy Park Apartments",
    city: "Plano",
    category: "personal",
    mapRegion: region42A,
    boundary: [
      { latitude: 33.0265, longitude: -96.7065 },
      { latitude: 33.0265, longitude: -96.6912 },
      { latitude: 33.0132, longitude: -96.6912 },
      { latitude: 33.0132, longitude: -96.7065 },
    ],
    checkoutStatus: "checked_out",
  },
  {
    id: "territory-15b",
    number: "15-B",
    city: "Richardson",
    category: "personal",
    mapRegion: {
      latitude: 32.9482,
      longitude: -96.7299,
      latitudeDelta: 0.015,
      longitudeDelta: 0.015,
    },
    boundary: [
      { latitude: 32.954, longitude: -96.736 },
      { latitude: 32.954, longitude: -96.724 },
      { latitude: 32.942, longitude: -96.724 },
      { latitude: 32.942, longitude: -96.736 },
    ],
    checkoutStatus: "checked_out",
  },
  {
    id: "territory-18c",
    number: "18-C",
    name: "Canyon Creek",
    city: "Richardson",
    category: "group",
    mapRegion: {
      latitude: 32.9855,
      longitude: -96.7501,
      latitudeDelta: 0.02,
      longitudeDelta: 0.02,
    },
    boundary: [
      { latitude: 32.994, longitude: -96.762 },
      { latitude: 32.994, longitude: -96.738 },
      { latitude: 32.977, longitude: -96.738 },
      { latitude: 32.977, longitude: -96.762 },
    ],
    checkoutStatus: "checked_out",
  },
  {
    id: "territory-07d",
    number: "07-D",
    city: "Allen",
    category: "group",
    mapRegion: {
      latitude: 33.1032,
      longitude: -96.6706,
      latitudeDelta: 0.016,
      longitudeDelta: 0.016,
    },
    boundary: [
      { latitude: 33.11, longitude: -96.679 },
      { latitude: 33.11, longitude: -96.662 },
      { latitude: 33.096, longitude: -96.662 },
      { latitude: 33.096, longitude: -96.679 },
    ],
    checkoutStatus: "turned_in",
    turnedInAt: "2025-11-28",
  },
  {
    id: "territory-61",
    number: "61",
    name: "Downtown Business",
    city: "Plano",
    category: "congregation",
    mapRegion: {
      latitude: 33.0195,
      longitude: -96.6985,
      latitudeDelta: 0.012,
      longitudeDelta: 0.012,
    },
    boundary: [
      { latitude: 33.025, longitude: -96.705 },
      { latitude: 33.025, longitude: -96.692 },
      { latitude: 33.014, longitude: -96.692 },
      { latitude: 33.014, longitude: -96.705 },
    ],
    checkoutStatus: "checked_out",
  },
  {
    id: "territory-88",
    number: "88",
    city: "Murphy",
    category: "congregation",
    mapRegion: {
      latitude: 33.0151,
      longitude: -96.6131,
      latitudeDelta: 0.02,
      longitudeDelta: 0.02,
    },
    boundary: [
      { latitude: 33.024, longitude: -96.625 },
      { latitude: 33.024, longitude: -96.602 },
      { latitude: 33.006, longitude: -96.602 },
      { latitude: 33.006, longitude: -96.625 },
    ],
    checkoutStatus: "checked_out",
  },
];

const addresses42A: TerritoryAddress[] = [
  {
    id: "addr-42a-1",
    territoryId: "territory-42a",
    streetAddress: "4100 Legacy Dr #118",
    residentName: "Maria Delgado",
    coordinate: { latitude: 33.0221, longitude: -96.7012 },
    visitOutcome: "at_home",
    notHomeAttempts: 0,
    visitHistory: [
      {
        id: "vh-1",
        recordedAt: "2025-12-10T15:30:00",
        outcome: "at_home",
        summary: "Brief discussion, placed tract.",
      },
    ],
    doNotVisit: false,
    notes: "Prefers late afternoon visits.",
  },
  {
    id: "addr-42a-2",
    territoryId: "territory-42a",
    streetAddress: "4110 Legacy Dr #204",
    coordinate: { latitude: 33.0205, longitude: -96.6995 },
    visitOutcome: "not_home",
    notHomeAttempts: 2,
    visitHistory: [
      {
        id: "vh-2",
        recordedAt: "2025-12-12T10:15:00",
        outcome: "not_home",
        summary: "No answer (1).",
      },
      {
        id: "vh-3",
        recordedAt: "2025-12-14T18:40:00",
        outcome: "not_home",
        summary: "No answer (2).",
      },
    ],
    doNotVisit: false,
  },
  {
    id: "addr-42a-3",
    territoryId: "territory-42a",
    streetAddress: "4122 Legacy Dr #310",
    coordinate: { latitude: 33.0188, longitude: -96.6978 },
    visitOutcome: "not_visited",
    notHomeAttempts: 0,
    visitHistory: [],
    doNotVisit: false,
    differentLanguage: "Spanish",
  },
  {
    id: "addr-42a-4",
    territoryId: "territory-42a",
    streetAddress: "4135 Legacy Dr #102",
    coordinate: { latitude: 33.0172, longitude: -96.6962 },
    visitOutcome: "not_home",
    notHomeAttempts: 3,
    visitHistory: [
      {
        id: "vh-4",
        recordedAt: "2025-12-01T11:00:00",
        outcome: "not_home",
        summary: "No answer (1).",
      },
      {
        id: "vh-5",
        recordedAt: "2025-12-05T16:20:00",
        outcome: "not_home",
        summary: "No answer (2).",
      },
      {
        id: "vh-6",
        recordedAt: "2025-12-09T09:45:00",
        outcome: "not_home",
        summary: "No answer (3). Letter may be sent.",
      },
    ],
    doNotVisit: false,
  },
  {
    id: "addr-42a-5",
    territoryId: "territory-42a",
    streetAddress: "4148 Legacy Dr #215",
    coordinate: { latitude: 33.0156, longitude: -96.6948 },
    visitOutcome: "not_visited",
    notHomeAttempts: 0,
    visitHistory: [],
    doNotVisit: true,
    notes: "Occupant requested no further visits.",
  },
  {
    id: "addr-42a-6",
    territoryId: "territory-42a",
    streetAddress: "4160 Legacy Dr #402",
    coordinate: { latitude: 33.0141, longitude: -96.7031 },
    visitOutcome: "not_visited",
    notHomeAttempts: 0,
    visitHistory: [],
    doNotVisit: false,
    deletionRequest: {
      status: "pending",
      explanation: "Building entrance is permanently closed; unit appears vacant.",
      requestedAt: "2025-12-15T13:00:00",
    },
  },
];

const addresses15B: TerritoryAddress[] = [
  {
    id: "addr-15b-1",
    territoryId: "territory-15b",
    streetAddress: "812 N Greenville Ave",
    coordinate: { latitude: 32.9495, longitude: -96.7308 },
    visitOutcome: "letter_sent",
    notHomeAttempts: 3,
    visitHistory: [
      {
        id: "vh-15b-1",
        recordedAt: "2025-11-20T10:00:00",
        outcome: "letter_sent",
        summary: "Letter left after three attempts.",
      },
    ],
    doNotVisit: false,
  },
  {
    id: "addr-15b-2",
    territoryId: "territory-15b",
    streetAddress: "825 N Greenville Ave",
    coordinate: { latitude: 32.9478, longitude: -96.7292 },
    visitOutcome: "not_visited",
    notHomeAttempts: 0,
    visitHistory: [],
    doNotVisit: false,
  },
];

const addresses18C: TerritoryAddress[] = [
  {
    id: "addr-18c-1",
    territoryId: "territory-18c",
    streetAddress: "1900 Canyon Creek Dr",
    coordinate: { latitude: 32.9868, longitude: -96.7515 },
    visitOutcome: "not_visited",
    notHomeAttempts: 0,
    visitHistory: [],
    doNotVisit: false,
  },
];

export const initialAddressesByTerritory: Record<string, TerritoryAddress[]> = {
  "territory-42a": addresses42A,
  "territory-15b": addresses15B,
  "territory-18c": addresses18C,
  "territory-07d": [],
  "territory-61": [],
  "territory-88": [],
};