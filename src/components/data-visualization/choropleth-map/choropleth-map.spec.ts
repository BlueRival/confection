import { describe, expect, it, vi } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './choropleth-map.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';
import { mockResizes } from '../../../../spec-support/observers.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, heard, inside, press, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './choropleth-map.samples.ts';

const ALL = [
  'Alabama',
  'Alaska',
  'Arizona',
  'Arkansas',
  'California',
  'Colorado',
  'Connecticut',
  'Delaware',
  'Florida',
  'Georgia',
  'Hawaii',
  'Idaho',
  'Illinois',
  'Indiana',
  'Iowa',
  'Kansas',
  'Kentucky',
  'Louisiana',
  'Maine',
  'Maryland',
  'Massachusetts',
  'Michigan',
  'Minnesota',
  'Mississippi',
  'Missouri',
  'Montana',
  'Nebraska',
  'Nevada',
  'New Hampshire',
  'New Jersey',
  'New Mexico',
  'New York',
  'North Carolina',
  'North Dakota',
  'Ohio',
  'Oklahoma',
  'Oregon',
  'Pennsylvania',
  'Rhode Island',
  'South Carolina',
  'South Dakota',
  'Tennessee',
  'Texas',
  'Utah',
  'Vermont',
  'Virginia',
  'Washington',
  'West Virginia',
  'Wisconsin',
  'Wyoming',
];
const STATES_WITH = (value: number): Array<{ state: string; value: number }> => ALL.map((state) => ({ state, value }));

const live = (host: HTMLElement): string => textsOf(host, '[aria-live="polite"]').join('');

describe('choropleth-map', () => {
  it('renders cf-choropleth-map with its defaults', async () => {
    const host = await mount('<cf-choropleth-map></cf-choropleth-map>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
  const DATA = [
    { state: 'Alaska', value: 10 },
    { state: 'Wisconsin', value: 20 },
    { state: 'Maine', value: 0 },
    { state: 'Texas', value: null },
  ];

  it('moves up and down to the nearest state of the row above or below, stays at the top and bottom rows, and tells the page each state once', async () => {
    const host = await mountElement('cf-choropleth-map', { data: DATA });
    const plot = inside(host, '[part="plot"]');
    const told = heard(host, 'cf-point-focus');
    const steps: string[] = [];
    for (const key of ['ArrowRight', 'ArrowDown', 'ArrowUp', 'ArrowUp']) {
      await press(plot, key);
      steps.push(live(host));
    }
    expect(steps).toEqual(['Alaska: 10', 'Wisconsin: 20', 'Alaska: 10', 'Alaska: 10']);
    expect(told).toEqual([
      { index: 0, state: 'Alaska', value: 10 },
      { index: 2, state: 'Wisconsin', value: 20 },
      { index: 0, state: 'Alaska', value: 10 },
    ]);
    await press(plot, 'End');
    await press(plot, 'ArrowDown');
    expect(live(host)).toBe('Florida: No data');
  });

  it('writes the table with all 50 states in name order, and "No data" for a state with no value or no entry', async () => {
    const host = await mountElement('cf-choropleth-map', { data: DATA, valueLabel: 'Rate' });
    expect(textsOf(host, 'thead th')).toEqual(['State', 'Rate']);
    const rows = textsOf(host, 'tbody tr');
    expect(rows).toHaveLength(50);
    expect([rows[0], rows[1], rows[49]]).toEqual(['AlabamaNo data', 'Alaska10', 'WyomingNo data']);
    expect(rows).toContain('Maine0');
    expect(rows).toContain('TexasNo data');
    expect(rows).toContain('Wisconsin20');
  });

  it('keys the value classes from zero up to the highest value, and below zero when a value is negative, and adds "No data" to the key only when a state has none', async () => {
    const full = STATES_WITH(5);
    const withAll = await mountElement('cf-choropleth-map', { data: full });
    expect(textsOf(withAll, '.cf-legend__label')).toEqual(['0 to 1', '1 to 2', '2 to 3', '3 to 4', '4 to 5']);
    const rates = await mountElement('cf-choropleth-map', { data: STATES_WITH(0.5) });
    expect(textsOf(rates, '.cf-legend__label')).toEqual(['0 to 0.1', '0.1 to 0.2', '0.2 to 0.3', '0.3 to 0.4', '0.4 to 0.5']);
    const some = await mountElement('cf-choropleth-map', {
      data: [
        { state: 'Ohio', value: -10 },
        { state: 'Utah', value: 30 },
      ],
    });
    const labels = textsOf(some, '.cf-legend__label');
    expect(labels[0]).toMatch(/^-10 to /);
    expect(labels.at(-1)).toBe('No data');
  });

  it('shows no key and "No data" for every state when the data is empty, and ignores an entry whose value is not a number', async () => {
    const host = await mountElement('cf-choropleth-map', { data: [{ state: 'Ohio', value: 'high' }, { state: 'Utah' }] });
    expect(allInside(host, '[part="legend"]')).toHaveLength(0);
    expect(textsOf(host, 'tbody tr').every((row) => row.endsWith('No data'))).toBe(true);
    await press(inside(host, '[part="plot"]'), 'End');
    expect(live(host)).toBe('Florida: No data');
  });

  it('starts at the first state when the first key is Up or Down', async () => {
    const host = await mountElement('cf-choropleth-map', { data: DATA });
    const told = heard(host, 'cf-point-focus');
    await press(inside(host, '[part="plot"]'), 'ArrowDown');
    expect([live(host), told]).toEqual(['Alaska: 10', [{ index: 0, state: 'Alaska', value: 10 }]]);
  });

  it('draws no states when the page is narrower than its columns', async () => {
    const resize = mockResizes();
    try {
      const host = await mountElement('cf-choropleth-map', { data: DATA });
      await resize(5);
      expect(allInside(host, '[part="plot"] rect')).toHaveLength(0);
      expect(textsOf(host, 'tbody tr')).toHaveLength(50);
    } finally {
      vi.unstubAllGlobals();
    }
  });

  checkReading(samples, { keepsPlaces: true });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['size'],
  classes: ['cf-choropleth-map__label--b1', 'cf-choropleth-map__outline', 'cf-choropleth-map__tile--b1'],
});
