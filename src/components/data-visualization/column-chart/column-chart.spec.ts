import { describe, expect, it } from 'vitest';
import { barBoxes, barsUnder, drawChart, noteBox, referenceLabelEnd } from '../../../../spec-support/chart-drawing.ts';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './column-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './column-chart.samples.ts';

const TAGS = ['bx-column-chart'];

describe('column-chart', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-column-chart with its defaults', async () => {
    const host = await mount('<bx-column-chart></bx-column-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

// The last bar is the only one that rises above the line at 40.
const DATA = [30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 48].map((value, i) => ({ label: `2026-10-${String(i + 1).padStart(2, '0')}`, value }));

describe('the labels of a column chart', () => {
  // Every bar is as tall as the bar with the note, so no side of its point is free of bars.
  it('puts the box of a note where it lies over no bar', async () => {
    const root = await drawChart('bx-column-chart', { data: DATA.map((one) => ({ ...one, value: 48 })), annotations: [{ label: '2026-10-12', text: 'Data backfill' }] });
    expect(barsUnder(noteBox(root), barBoxes(root, '.bx-column-chart__bar'))).toEqual([]);
  });

  it('ends the label of a reference line before a bar that rises above the line', async () => {
    const root = await drawChart('bx-column-chart', { data: DATA, references: [{ value: 40, label: 'Weekly target' }] });
    const tallest = barBoxes(root, '.bx-column-chart__bar').at(-1);
    expect(referenceLabelEnd(root)).toBeLessThan(tallest?.x0 ?? Number.NaN);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['color', 'size'],
  classes: [
    'bx-column-chart__bar', 'bx-column-chart__bar--active', 'bx-column-chart__bar--s2', 'bx-column-chart__bar--s3', 'bx-column-chart__bar--s4',
    'bx-column-chart__bar--s5', 'bx-column-chart__bar--s6', 'bx-column-chart__bar--s7', 'bx-column-chart__bar--s8', 'bx-column-chart__value',
  ],
});
