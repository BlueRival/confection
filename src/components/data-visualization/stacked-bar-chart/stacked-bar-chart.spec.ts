import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { drawChart } from '../../../../spec-support/chart-drawing.ts';
import { mount } from '../../../../spec-support/mount.ts';
import { labelsOffTheirFill, seriesWithoutLabelColor } from '../../../../spec-support/series-labels.ts';
import { samples } from './stacked-bar-chart.samples.ts';
import './stacked-bar-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';

describe('stacked-bar-chart', () => {
  it('renders cf-stacked-bar-chart with its defaults', async () => {
    const host = await mount('<cf-stacked-bar-chart></cf-stacked-bar-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

// A label inside a fill is small text. The palette has a label color for each series color, which reaches 4.5:1 on it.
describe('the labels inside the fills of cf-stacked-bar-chart', () => {
  it('name the series of their fill', async () => {
    const root = await drawChart('cf-stacked-bar-chart', samples[0]?.settings ?? {});
    const labels = labelsOffTheirFill(root, 'cf-stacked-bar-chart__segment-label');
    expect(labels.inFills).toBeGreaterThan(0);
    expect(labels.off).toEqual([]);
  });

  it('take the label color of their series', () => {
    expect(seriesWithoutLabelColor(path.join(import.meta.dirname, 'stacked-bar-chart.css'), 'cf-stacked-bar-chart__segment-label')).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  classes: [
    'cf-stacked-bar-chart__key',
    'cf-stacked-bar-chart__key--s2',
    'cf-stacked-bar-chart__key--s3',
    'cf-stacked-bar-chart__key--s4',
    'cf-stacked-bar-chart__key--s5',
    'cf-stacked-bar-chart__key--s6',
    'cf-stacked-bar-chart__key--s7',
    'cf-stacked-bar-chart__key--s8',
    'cf-stacked-bar-chart__key--severity-critical',
    'cf-stacked-bar-chart__key--severity-high',
    'cf-stacked-bar-chart__key--severity-low',
    'cf-stacked-bar-chart__key--severity-medium',
    'cf-stacked-bar-chart__segment--active',
    'cf-stacked-bar-chart__segment--s6',
    'cf-stacked-bar-chart__segment--s7',
    'cf-stacked-bar-chart__segment--s8',
    'cf-stacked-bar-chart__segment--severity-critical',
    'cf-stacked-bar-chart__segment--severity-high',
    'cf-stacked-bar-chart__segment--severity-low',
    'cf-stacked-bar-chart__segment--severity-medium',
    'cf-stacked-bar-chart__segment-label--s3',
    'cf-stacked-bar-chart__segment-label--s5',
    'cf-stacked-bar-chart__segment-label--s6',
    'cf-stacked-bar-chart__segment-label--s7',
    'cf-stacked-bar-chart__segment-label--s8',
    'cf-stacked-bar-chart__segment-label--severity-critical',
    'cf-stacked-bar-chart__segment-label--severity-high',
    'cf-stacked-bar-chart__segment-label--severity-low',
    'cf-stacked-bar-chart__segment-label--severity-medium',
    'cf-stacked-bar-chart__tip',
    'cf-stacked-bar-chart__tip-row',
    'cf-stacked-bar-chart__tip-value',
  ],
});
