import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { drawChart } from '../../../../spec-support/chart-drawing.ts';
import { mount } from '../../../../spec-support/mount.ts';
import { labelsOffTheirFill, seriesWithoutLabelColor } from '../../../../spec-support/series-labels.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { samples } from './proportion-bar.samples.ts';
import './proportion-bar.tsx';

const TAGS = ['bx-proportion-bar'];

describe('proportion-bar', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-proportion-bar with its defaults', async () => {
    const host = await mount('<bx-proportion-bar></bx-proportion-bar>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

// A label inside a fill is small text. The palette has a label color for each series color, which reaches 4.5:1 on it.
describe('the labels inside the fills of bx-proportion-bar', () => {
  it('name the series of their fill', async () => {
    const root = await drawChart('bx-proportion-bar', samples[0]?.settings ?? {});
    const labels = labelsOffTheirFill(root, 'bx-proportion-bar__label');
    expect(labels.inFills).toBeGreaterThan(0);
    expect(labels.off).toEqual([]);
  });

  it('take the label color of their series', () => {
    expect(seriesWithoutLabelColor(path.join(import.meta.dirname, 'proportion-bar.css'), 'bx-proportion-bar__label')).toEqual([]);
  });
});
