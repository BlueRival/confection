import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { drawChart } from '../../../../spec-support/chart-drawing.ts';
import { mount } from '../../../../spec-support/mount.ts';
import { labelsOffTheirFill, seriesWithoutLabelColor } from '../../../../spec-support/series-labels.ts';
import { samples } from './proportion-bar.samples.ts';
import './proportion-bar.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';

describe('proportion-bar', () => {
  it('renders cf-proportion-bar with its defaults', async () => {
    const host = await mount('<cf-proportion-bar></cf-proportion-bar>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

// A label inside a fill is small text. The palette has a label color for each series color, which reaches 4.5:1 on it.
describe('the labels inside the fills of cf-proportion-bar', () => {
  it('name the series of their fill', async () => {
    const root = await drawChart('cf-proportion-bar', samples[0]?.settings ?? {});
    const labels = labelsOffTheirFill(root, 'cf-proportion-bar__label');
    expect(labels.inFills).toBeGreaterThan(0);
    expect(labels.off).toEqual([]);
  });

  it('take the label color of their series', () => {
    expect(seriesWithoutLabelColor(path.join(import.meta.dirname, 'proportion-bar.css'), 'cf-proportion-bar__label')).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['dense', 'size'],
  classes: [
    'cf-proportion-bar__label--other',
    'cf-proportion-bar__label--s5',
    'cf-proportion-bar__label--s6',
    'cf-proportion-bar__label--s7',
    'cf-proportion-bar__label--s8',
    'cf-proportion-bar__label--severity-critical',
    'cf-proportion-bar__label--severity-high',
    'cf-proportion-bar__label--severity-low',
    'cf-proportion-bar__label--severity-medium',
    'cf-proportion-bar__segment--active',
    'cf-proportion-bar__segment--s6',
    'cf-proportion-bar__segment--s7',
    'cf-proportion-bar__segment--s8',
    'cf-proportion-bar__swatch--other',
  ],
});
