import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';
import { ARIZONA, REGIONS, UNITED_STATES, WORLD } from '../../../shared/sample-maps.ts';

// Made-up values that are always the same.
const made = (ids: readonly string[], from: number, to: number): SampleValue[] =>
  ids.map((id, i) => ({ id, value: Math.round(from + (((i * 37 + id.length * 11 + (id.codePointAt(0) ?? 0) * 7) % 23) / 22) * (to - from)) }));
const COUNTRIES = Object.keys(REGIONS);
const regionsOf = (country: string): string[] => (REGIONS[country] ?? '').split(',').map((code) => `${country}-${code}`);
const ORDERS_BY_STATE = made(regionsOf('US'), 40, 900);

// The counties of Arizona have the numbers 001 to 027, odd ones only. The last 3 have no value.
const ON_TIME_BY_COUNTY = made(
  Array.from({ length: 12 }, (_, i) => `US-AZ-${String(i * 2 + 1).padStart(3, '0')}`),
  61,
  99,
);

export const samples: readonly Sample[] = [
  {
    name: 'The world, where every country opens',
    tag: 'cf-region-map',
    settings: {
      label: 'Orders by country, 2026',
      valueLabel: 'Orders',
      cities: 6,
      folder: 'sample-maps',
      maps: { world: WORLD, US: UNITED_STATES, 'US-AZ': ARIZONA },
      data: [...made(COUNTRIES, 200, 9800), ...COUNTRIES.flatMap((country) => made(regionsOf(country), 20, 900)), ...ON_TIME_BY_COUNTY],
      summary: 'Orders came from 40 countries. Open a country to see its regions, and Arizona in the United States to see its counties.',
    },
    html: '',
  },
  {
    name: 'The United States with its largest cities, and Alaska and Hawaii in frames',
    tag: 'cf-region-map',
    settings: {
      label: 'Orders by state, 2026',
      valueLabel: 'Orders',
      place: 'US',
      cities: 8,
      maps: { US: UNITED_STATES },
      data: ORDERS_BY_STATE,
      summary: 'Every state and the District of Columbia ordered.',
    },
    html: '',
  },
  {
    name: 'One region: a state by county, where some counties have no value, small',
    tag: 'cf-region-map',
    settings: {
      label: 'Deliveries on time by county, Arizona',
      format: 'percent',
      size: 'sm',
      valueLabel: 'On time',
      place: 'US-AZ',
      maps: { 'US-AZ': ARIZONA },
      data: ON_TIME_BY_COUNTY,
      summary: '3 of 15 counties have no deliveries yet.',
    },
    html: '',
  },
];
