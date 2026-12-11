import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { drawChart } from '../../../../spec-support/chart-drawing.ts';
import { mount } from '../../../../spec-support/mount.ts';
import { labelsOffTheirFill, seriesWithoutLabelColor } from '../../../../spec-support/series-labels.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { samples } from './proportion-bar.samples.ts';
import './proportion-bar.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';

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

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['dense', 'form', 'size'],
  classes: [
    'bx-proportion-bar__label', 'bx-proportion-bar__label--other', 'bx-proportion-bar__label--s1', 'bx-proportion-bar__label--s2',
    'bx-proportion-bar__label--s3', 'bx-proportion-bar__label--s4', 'bx-proportion-bar__label--s5', 'bx-proportion-bar__label--s6',
    'bx-proportion-bar__label--s7', 'bx-proportion-bar__label--s8', 'bx-proportion-bar__label--severity-critical',
    'bx-proportion-bar__label--severity-high', 'bx-proportion-bar__label--severity-low', 'bx-proportion-bar__label--severity-medium',
    'bx-proportion-bar__segment', 'bx-proportion-bar__segment--active', 'bx-proportion-bar__segment--other', 'bx-proportion-bar__segment--s2',
    'bx-proportion-bar__segment--s3', 'bx-proportion-bar__segment--s4', 'bx-proportion-bar__segment--s5', 'bx-proportion-bar__segment--s6',
    'bx-proportion-bar__segment--s7', 'bx-proportion-bar__segment--s8', 'bx-proportion-bar__segment--severity-critical',
    'bx-proportion-bar__segment--severity-high', 'bx-proportion-bar__segment--severity-low', 'bx-proportion-bar__segment--severity-medium',
    'bx-proportion-bar__swatch--other',
  ],
});
