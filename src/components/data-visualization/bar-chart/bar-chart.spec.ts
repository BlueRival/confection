import { describe, expect, it } from 'vitest';
import { barBoxes, barsUnder, drawChart, noteBox, referenceLabelEnd } from '../../../../spec-support/chart-drawing.ts';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './bar-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './bar-chart.samples.ts';

const TAGS = ['bx-bar-chart'];

describe('bar-chart', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-bar-chart with its defaults', async () => {
    const host = await mount('<bx-bar-chart></bx-bar-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

// The last bar is the only one that rises above the line at 40.
const DATA = ['North', 'South', 'East', 'West', 'Center', 'Coast', 'Hills', 'Plains'].map((label, i) => ({ label, value: i === 7 ? 48 : 30 }));

describe('the labels of a bar chart', () => {
  // Every bar is as tall as the bar with the note, so no side of its point is free of bars.
  it('puts the box of a note where it lies over no bar', async () => {
    const root = await drawChart('bx-bar-chart', { data: DATA.map((one) => ({ ...one, value: 48 })), annotations: [{ label: 'Plains', text: 'Data backfill' }] });
    expect(barsUnder(noteBox(root), barBoxes(root, '.bx-bar-chart__bar'))).toEqual([]);
  });

  it('puts the box of a note at least the label gap from a reference line', async () => {
    const root = await drawChart('bx-bar-chart', { data: DATA, references: [{ value: 40, label: 'Weekly target' }], annotations: [{ label: 'Plains', text: 'Data backfill' }] });
    const line = Number(root.querySelector('.bx-reference-line__line')?.getAttribute('y1'));
    const box = noteBox(root);
    expect(Math.min(Math.abs(box.y0 - line), Math.abs(box.y1 - line))).toBeGreaterThanOrEqual(6);
    expect(box.y0 < line && line < box.y1).toBe(false);
  });

  it('ends the label of a reference line before a bar that rises above the line', async () => {
    const root = await drawChart('bx-bar-chart', { data: DATA, references: [{ value: 40, label: 'Weekly target' }] });
    const tallest = barBoxes(root, '.bx-bar-chart__bar').at(-1);
    expect(referenceLabelEnd(root)).toBeLessThan(tallest?.x0 ?? Number.NaN);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['color', 'labels', 'size'],
  classes: [
    'bx-bar-chart__bar', 'bx-bar-chart__bar--active', 'bx-bar-chart__bar--s2', 'bx-bar-chart__bar--s3', 'bx-bar-chart__bar--s4',
    'bx-bar-chart__bar--s5', 'bx-bar-chart__bar--s6', 'bx-bar-chart__bar--s7', 'bx-bar-chart__bar--s8',
  ],
});
