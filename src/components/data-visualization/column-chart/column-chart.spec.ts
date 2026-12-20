import { describe, expect, it } from 'vitest';
import { barBoxes, barsUnder, drawChart, noteBox, referenceLabelEnd } from '../../../../spec-support/chart-drawing.ts';
import { mount } from '../../../../spec-support/mount.ts';
import './column-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';
import { samples } from './column-chart.samples.ts';

describe('column-chart', () => {
  it('renders cf-column-chart with its defaults', async () => {
    const host = await mount('<cf-column-chart></cf-column-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

// The last bar is the only one that rises above the line at 40.
const DATA = [30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 48].map((value, i) => ({ label: `2026-10-${String(i + 1).padStart(2, '0')}`, value }));

describe('the labels of a column chart', () => {
  // Every bar is as tall as the bar with the note, so no side of its point is free of bars.
  it('puts the box of a note where it lies over no bar', async () => {
    const root = await drawChart('cf-column-chart', {
      data: DATA.map((one) => ({ ...one, value: 48 })),
      annotations: [{ label: '2026-10-12', text: 'Data backfill' }],
    });
    expect(barsUnder(noteBox(root), barBoxes(root, '.cf-column-chart__bar'))).toEqual([]);
  });

  it('ends the label of a reference line before a bar that rises above the line', async () => {
    const root = await drawChart('cf-column-chart', { data: DATA, references: [{ value: 40, label: 'Weekly target' }] });
    const tallest = barBoxes(root, '.cf-column-chart__bar').at(-1);
    expect(referenceLabelEnd(root)).toBeLessThan(tallest?.x0 ?? Number.NaN);
  });

  it('writes the label of a reference line in two lines where it fits between two bars only so', async () => {
    const data = [48, 2, 48].map((value, i) => ({ label: `Week ${i + 1}`, value }));
    const root = await drawChart('cf-column-chart', { data, references: [{ value: 30, label: 'Target for the week of the first release' }] }, 400);
    expect([...root.querySelectorAll('.cf-reference-line__label tspan')].map((line) => line.textContent)).toEqual([
      'Target for the week of',
      'the first release, 30',
    ]);
    const [, , last] = barBoxes(root, '.cf-column-chart__bar');
    expect(referenceLabelEnd(root)).toBeLessThan(last?.x0 ?? Number.NaN);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  classes: [
    'cf-column-chart__bar--active',
    'cf-column-chart__bar--s3',
    'cf-column-chart__bar--s4',
    'cf-column-chart__bar--s6',
    'cf-column-chart__bar--s7',
    'cf-column-chart__bar--s8',
  ],
});
