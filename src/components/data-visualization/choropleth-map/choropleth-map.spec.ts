import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './choropleth-map.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './choropleth-map.samples.ts';

const TAGS = ['bx-choropleth-map'];

describe('choropleth-map', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-choropleth-map with its defaults', async () => {
    const host = await mount('<bx-choropleth-map></bx-choropleth-map>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['format', 'size'],
  classes: [
    'bx-choropleth-map__abbr', 'bx-choropleth-map__amount', 'bx-choropleth-map__label--b1', 'bx-choropleth-map__label--b2',
    'bx-choropleth-map__label--b3', 'bx-choropleth-map__label--b4', 'bx-choropleth-map__label--b5', 'bx-choropleth-map__label--b6',
    'bx-choropleth-map__label--b7', 'bx-choropleth-map__label--b8', 'bx-choropleth-map__label--b9', 'bx-choropleth-map__outline',
    'bx-choropleth-map__tile', 'bx-choropleth-map__tile--b1', 'bx-choropleth-map__tile--b2', 'bx-choropleth-map__tile--b3',
    'bx-choropleth-map__tile--b4', 'bx-choropleth-map__tile--b5', 'bx-choropleth-map__tile--b6', 'bx-choropleth-map__tile--b7',
    'bx-choropleth-map__tile--b8', 'bx-choropleth-map__tile--b9', 'bx-choropleth-map__tile--empty',
  ],
});
