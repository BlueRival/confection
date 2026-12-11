import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { drawChart } from '../../../../spec-support/chart-drawing.ts';
import { mount } from '../../../../spec-support/mount.ts';
import { labelsOffTheirFill, seriesWithoutLabelColor } from '../../../../spec-support/series-labels.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { samples } from './pie-chart.samples.ts';
import './pie-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';

const TAGS = ['bx-pie-chart'];

describe('pie-chart', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-pie-chart with its defaults', async () => {
    const host = await mount('<bx-pie-chart></bx-pie-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

// A label inside a fill is small text. The palette has a label color for each series color, which reaches 4.5:1 on it.
describe('the labels inside the fills of bx-pie-chart', () => {
  it('name the series of their fill', async () => {
    const root = await drawChart('bx-pie-chart', samples[2]?.settings ?? {});
    const labels = labelsOffTheirFill(root, 'bx-pie-chart__label');
    expect(labels.inFills).toBeGreaterThan(0);
    expect(labels.off).toEqual([]);
  });

  it('take the label color of their series', () => {
    expect(seriesWithoutLabelColor(path.join(import.meta.dirname, 'pie-chart.css'), 'bx-pie-chart__label')).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['centerLabel', 'format', 'size'],
  classes: [
    'bx-pie-chart__label', 'bx-pie-chart__label--other', 'bx-pie-chart__label--s1', 'bx-pie-chart__label--s2', 'bx-pie-chart__label--s3',
    'bx-pie-chart__label--s4', 'bx-pie-chart__label--s5', 'bx-pie-chart__label--s6', 'bx-pie-chart__label--s7', 'bx-pie-chart__label--s8',
    'bx-pie-chart__slice',
  ],
});
