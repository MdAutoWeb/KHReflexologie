export type PracticeLocation = {
  street: string;
  postalCode: string;
  city: string;
  region: string;
  full: string;
  mapsQuery: string;
  latitude: number;
  longitude: number;
};

/** Permanente praktijklocatie */
export const PRACTICE_LOCATION: PracticeLocation = {
  street: "Grote Ede 35",
  postalCode: "8200",
  city: "Sint-Andries",
  region: "West-Vlaanderen",
  full: "Grote Ede 35, 8200 Sint-Andries",
  mapsQuery: "Grote+Ede+35,+8200+Sint-Andries,+Belgium",
  latitude: 51.18878,
  longitude: 3.18407,
};

/** @deprecated Gebruik PRACTICE_LOCATION — adres is permanent Sint-Andries */
export const DEFAULT_LOCATION = PRACTICE_LOCATION;
/** @deprecated Gebruik PRACTICE_LOCATION */
export const SUMMER_LOCATION = PRACTICE_LOCATION;

export function getCurrentLocation(): PracticeLocation {
  return PRACTICE_LOCATION;
}
