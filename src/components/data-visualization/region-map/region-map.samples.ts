import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';
import { ARIZONA, ITALY, KENYA, UNITED_STATES, WORLD } from '../../../shared/sample-maps.ts';

// Made-up values that are always the same.
const made = (ids: readonly string[], from: number, to: number): SampleValue[] =>
  ids.map((id, i) => ({ id, value: Math.round(from + (((i * 37 + id.length * 11 + (id.codePointAt(0) ?? 0) * 7) % 23) / 22) * (to - from)) }));
const numbered = (country: string, count: number): string[] =>
  Array.from({ length: count }, (_, i) => `${country}-${String(i + 1).padStart(2, '0')}`);

const COUNTRIES = 'US CA MX BR AR CL PE CO ES FR DE IT GB PL SE NO FI UA TR EG ZA NG KE ET TZ MA DZ SA IN CN JP KR ID AU NZ TH VN PH PK KZ'.split(
  ' ',
);
const STATES =
  'AL AK AZ AR CA CO CT DC DE FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY';
const REGIONS_OF_ITALY = '21 23 25 32 34 36 42 45 52 55 57 62 65 67 72 75 77 78 82 88'.split(' ').map((code) => `IT-${code}`);

const ORDERS_BY_STATE = made(
  STATES.split(' ').map((state) => `US-${state}`),
  40,
  900,
);

// The counties of Arizona have the numbers 001 to 027, odd ones only. The last 3 have no value.
const ON_TIME_BY_COUNTY = made(
  Array.from({ length: 12 }, (_, i) => `US-AZ-${String(i * 2 + 1).padStart(3, '0')}`),
  61,
  99,
);

export const samples: readonly Sample[] = [
  {
    name: 'The world, with a map inside some countries',
    tag: 'cf-region-map',
    settings: {
      label: 'Orders by country, 2026',
      valueLabel: 'Orders',
      cities: 6,
      maps: { world: WORLD, US: UNITED_STATES, 'US-AZ': ARIZONA, KE: KENYA, IT: ITALY },
      data: [
        ...made(COUNTRIES, 200, 9800),
        ...ORDERS_BY_STATE,
        ...ON_TIME_BY_COUNTY,
        ...made(numbered('KE', 47), 2, 60),
        ...made(REGIONS_OF_ITALY, 20, 400),
      ],
      summary: 'Orders came from 40 countries. Open the United States, Kenya or Italy to see their regions, and Arizona to see its counties.',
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
