import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './choropleth-map.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';
import { samples } from './choropleth-map.samples.ts';

describe('choropleth-map', () => {
  it('renders bx-choropleth-map with its defaults', async () => {
    const host = await mount('<bx-choropleth-map></bx-choropleth-map>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples, { keepsPlaces: true });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['format', 'size'],
  classes: ['bx-choropleth-map__label--b1', 'bx-choropleth-map__outline', 'bx-choropleth-map__tile--b1',
  ],
});
