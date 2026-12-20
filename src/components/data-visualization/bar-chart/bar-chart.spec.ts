import { describe, expect, it } from 'vitest';
import { barBoxes, barsUnder, drawChart, noteBox, referenceLabelEnd } from '../../../../spec-support/chart-drawing.ts';
import { mount } from '../../../../spec-support/mount.ts';
import './bar-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';
import { samples } from './bar-chart.samples.ts';

describe('bar-chart', () => {
  it('renders cf-bar-chart with its defaults', async () => {
    const host = await mount('<cf-bar-chart></cf-bar-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

// The last bar is the only one that rises above the line at 40.
const DATA = ['North', 'South', 'East', 'West', 'Center', 'Coast', 'Hills', 'Plains'].map((label, i) => ({ label, value: i === 7 ? 48 : 30 }));

describe('the labels of a bar chart', () => {
  it('shows the value of the highest bar only when there are more than six bars and labels is auto', async () => {
    const root = await drawChart('cf-bar-chart', { data: DATA, labels: 'auto' });
    expect([...root.querySelectorAll('.cf-chart-axis__value')].map((one) => one.textContent)).toEqual(['48']);
  });

  // Every bar is as tall as the bar with the note, so no side of its point is free of bars.
  it('puts the box of a note where it lies over no bar', async () => {
    const root = await drawChart('cf-bar-chart', {
      data: DATA.map((one) => ({ ...one, value: 48 })),
      annotations: [{ label: 'Plains', text: 'Data backfill' }],
    });
    expect(barsUnder(noteBox(root), barBoxes(root, '.cf-bar-chart__bar'))).toEqual([]);
  });

  it('puts the box of a note at least the label gap from a reference line', async () => {
    const root = await drawChart('cf-bar-chart', {
      data: DATA,
      references: [{ value: 40, label: 'Weekly target' }],
      annotations: [{ label: 'Plains', text: 'Data backfill' }],
    });
    const line = Number(root.querySelector('.cf-reference-line__line')?.getAttribute('y1'));
    const box = noteBox(root);
    expect(Math.min(Math.abs(box.y0 - line), Math.abs(box.y1 - line))).toBeGreaterThanOrEqual(6);
    expect(box.y0 < line && line < box.y1).toBe(false);
  });

  it('ends the label of a reference line before a bar that rises above the line', async () => {
    const root = await drawChart('cf-bar-chart', { data: DATA, references: [{ value: 40, label: 'Weekly target' }] });
    const tallest = barBoxes(root, '.cf-bar-chart__bar').at(-1);
    expect(referenceLabelEnd(root)).toBeLessThan(tallest?.x0 ?? Number.NaN);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['labels'],
  parts: ['tooltip'],
  classes: [
    'cf-bar-chart__bar--active',
    'cf-bar-chart__bar--s3',
    'cf-bar-chart__bar--s5',
    'cf-bar-chart__bar--s6',
    'cf-bar-chart__bar--s7',
    'cf-bar-chart__bar--s8',
  ],
});
