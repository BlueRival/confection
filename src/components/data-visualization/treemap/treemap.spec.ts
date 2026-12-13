import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { drawChart } from '../../../../spec-support/chart-drawing.ts';
import { mount } from '../../../../spec-support/mount.ts';
import { labelsOffTheirFill, seriesWithoutLabelColor } from '../../../../spec-support/series-labels.ts';
import { samples } from './treemap.samples.ts';
import './treemap.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';

describe('treemap', () => {
  it('renders cf-treemap with its defaults', async () => {
    const host = await mount('<cf-treemap></cf-treemap>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

// A label inside a fill is small text. The palette has a label color for each series color, which reaches 4.5:1 on it.
describe('the labels inside the fills of cf-treemap', () => {
  it('name the series of their fill', async () => {
    const root = await drawChart('cf-treemap', samples[0]?.settings ?? {});
    const labels = labelsOffTheirFill(root, 'cf-treemap__label');
    expect(labels.inFills).toBeGreaterThan(0);
    expect(labels.off).toEqual([]);
  });

  it('take the label color of their series', () => {
    expect(seriesWithoutLabelColor(path.join(import.meta.dirname, 'treemap.css'), 'cf-treemap__label')).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  classes: ['cf-treemap__label--other', 'cf-treemap__label--s8', 'cf-treemap__tile--active',
  ],
});
