import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { drawChart } from '../../../../spec-support/chart-drawing.ts';
import { mount } from '../../../../spec-support/mount.ts';
import { labelsOffTheirFill, seriesWithoutLabelColor } from '../../../../spec-support/series-labels.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { samples } from './treemap.samples.ts';
import './treemap.tsx';

const TAGS = ['bx-treemap'];

describe('treemap', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-treemap with its defaults', async () => {
    const host = await mount('<bx-treemap></bx-treemap>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

// A label inside a fill is small text. The palette has a label color for each series color, which reaches 4.5:1 on it.
describe('the labels inside the fills of bx-treemap', () => {
  it('name the series of their fill', async () => {
    const root = await drawChart('bx-treemap', samples[0]?.settings ?? {});
    const labels = labelsOffTheirFill(root, 'bx-treemap__label');
    expect(labels.inFills).toBeGreaterThan(0);
    expect(labels.off).toEqual([]);
  });

  it('take the label color of their series', () => {
    expect(seriesWithoutLabelColor(path.join(import.meta.dirname, 'treemap.css'), 'bx-treemap__label')).toEqual([]);
  });
});
