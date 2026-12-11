import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { drawChart } from '../../../../spec-support/chart-drawing.ts';
import { mount } from '../../../../spec-support/mount.ts';
import { labelsOffTheirFill, seriesWithoutLabelColor } from '../../../../spec-support/series-labels.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { samples } from './treemap.samples.ts';
import './treemap.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';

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

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['size'],
  classes: [
    'bx-treemap__amount', 'bx-treemap__label--other', 'bx-treemap__label--s1', 'bx-treemap__label--s2', 'bx-treemap__label--s3',
    'bx-treemap__label--s4', 'bx-treemap__label--s5', 'bx-treemap__label--s6', 'bx-treemap__label--s7', 'bx-treemap__label--s8', 'bx-treemap__name',
    'bx-treemap__tile', 'bx-treemap__tile--active', 'bx-treemap__tile--other', 'bx-treemap__tile--s2', 'bx-treemap__tile--s3', 'bx-treemap__tile--s4',
    'bx-treemap__tile--s5', 'bx-treemap__tile--s6', 'bx-treemap__tile--s7', 'bx-treemap__tile--s8',
  ],
});
