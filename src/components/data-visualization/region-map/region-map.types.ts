/** A point of a map file: its longitude and its latitude. */
export type Place = readonly [longitude: number, latitude: number];

/** What a map file says about a country, a region or a city. */
export interface MapProperties {
  type: 'country' | 'area' | 'region' | 'city';
  id: string | number;
  name: string;
  /** For a city: the id of its region, and the number of people in it. */
  region?: string;
  population?: number;
}

/** One outline or one city of a map file, as GeoJSON. */
export interface MapFeature {
  type: 'Feature';
  properties: MapProperties;
  geometry:
    | { type: 'MultiPolygon'; coordinates: readonly (readonly (readonly Place[])[])[] }
    | { type: 'Polygon'; coordinates: readonly (readonly Place[])[] }
    | { type: 'Point'; coordinates: Place };
}

/** A part of the globe, in degrees. A box whose west is greater than its east crosses the date line. */
export type MapBox = readonly [west: number, south: number, east: number, north: number];

/** The content of a map file. */
export interface MapFile {
  type: 'FeatureCollection';
  name: string;
  /** The parts that lie far from the rest, such as Alaska and Hawaii. The map draws them apart, so the rest is larger. */
  insets?: readonly MapBox[];
  features: readonly MapFeature[];
}

/** A region as it is drawn: the path of its outline, and where its tooltip takes hold. */
export interface DrawnRegion {
  id: string;
  name: string;
  path: string;
  middle: readonly [x: number, y: number];
}

/** A city as it is drawn: its mark, and its name beside it when there is room. */
export interface DrawnCity {
  id: string;
  name: string;
  x: number;
  y: number;
  label: CityLabel | null;
}

/** Where the name of a city stands. */
export interface CityLabel {
  x: number;
  y: number;
  anchor: 'start' | 'middle' | 'end';
}

/** The frame around a part of the map that is drawn apart. */
export interface DrawnFrame {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** A map that fits the width of its component. */
export interface DrawnMap {
  height: number;
  frames: readonly DrawnFrame[];
  regions: readonly DrawnRegion[];
  cities: readonly DrawnCity[];
}

/** The region that a person opened. */
export interface OpenedRegion {
  id: string;
  name: string;
}
