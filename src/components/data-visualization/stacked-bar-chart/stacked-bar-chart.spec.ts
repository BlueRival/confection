import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { drawChart } from '../../../../spec-support/chart-drawing.ts';
import { mount } from '../../../../spec-support/mount.ts';
import { labelsOffTheirFill, seriesWithoutLabelColor } from '../../../../spec-support/series-labels.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { samples } from './stacked-bar-chart.samples.ts';
import './stacked-bar-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';

const TAGS = ['bx-stacked-bar-chart'];

describe('stacked-bar-chart', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-stacked-bar-chart with its defaults', async () => {
    const host = await mount('<bx-stacked-bar-chart></bx-stacked-bar-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

// A label inside a fill is small text. The palette has a label color for each series color, which reaches 4.5:1 on it.
describe('the labels inside the fills of bx-stacked-bar-chart', () => {
  it('name the series of their fill', async () => {
    const root = await drawChart('bx-stacked-bar-chart', samples[0]?.settings ?? {});
    const labels = labelsOffTheirFill(root, 'bx-stacked-bar-chart__segment-label');
    expect(labels.inFills).toBeGreaterThan(0);
    expect(labels.off).toEqual([]);
  });

  it('take the label color of their series', () => {
    expect(seriesWithoutLabelColor(path.join(import.meta.dirname, 'stacked-bar-chart.css'), 'bx-stacked-bar-chart__segment-label')).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['size', 'sort'],
  classes: [
    'bx-stacked-bar-chart__key', 'bx-stacked-bar-chart__key--s2', 'bx-stacked-bar-chart__key--s3', 'bx-stacked-bar-chart__key--s4',
    'bx-stacked-bar-chart__key--s5', 'bx-stacked-bar-chart__key--s6', 'bx-stacked-bar-chart__key--s7', 'bx-stacked-bar-chart__key--s8',
    'bx-stacked-bar-chart__key--severity-critical', 'bx-stacked-bar-chart__key--severity-high', 'bx-stacked-bar-chart__key--severity-low',
    'bx-stacked-bar-chart__key--severity-medium', 'bx-stacked-bar-chart__segment', 'bx-stacked-bar-chart__segment--active',
    'bx-stacked-bar-chart__segment--s2', 'bx-stacked-bar-chart__segment--s3', 'bx-stacked-bar-chart__segment--s4',
    'bx-stacked-bar-chart__segment--s5', 'bx-stacked-bar-chart__segment--s6', 'bx-stacked-bar-chart__segment--s7',
    'bx-stacked-bar-chart__segment--s8', 'bx-stacked-bar-chart__segment--severity-critical', 'bx-stacked-bar-chart__segment--severity-high',
    'bx-stacked-bar-chart__segment--severity-low', 'bx-stacked-bar-chart__segment--severity-medium', 'bx-stacked-bar-chart__segment-label',
    'bx-stacked-bar-chart__segment-label--s1', 'bx-stacked-bar-chart__segment-label--s2', 'bx-stacked-bar-chart__segment-label--s3',
    'bx-stacked-bar-chart__segment-label--s4', 'bx-stacked-bar-chart__segment-label--s5', 'bx-stacked-bar-chart__segment-label--s6',
    'bx-stacked-bar-chart__segment-label--s7', 'bx-stacked-bar-chart__segment-label--s8', 'bx-stacked-bar-chart__segment-label--severity-critical',
    'bx-stacked-bar-chart__segment-label--severity-high', 'bx-stacked-bar-chart__segment-label--severity-low',
    'bx-stacked-bar-chart__segment-label--severity-medium', 'bx-stacked-bar-chart__tip', 'bx-stacked-bar-chart__tip-row',
    'bx-stacked-bar-chart__tip-value',
  ],
});
