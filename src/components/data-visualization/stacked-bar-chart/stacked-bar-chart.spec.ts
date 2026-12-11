import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { drawChart } from '../../../../spec-support/chart-drawing.ts';
import { mount } from '../../../../spec-support/mount.ts';
import { labelsOffTheirFill, seriesWithoutLabelColor } from '../../../../spec-support/series-labels.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { samples } from './stacked-bar-chart.samples.ts';
import './stacked-bar-chart.tsx';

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
