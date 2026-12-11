import { describe, expect, it } from 'vitest';
import { boxesStruck, drawChart, drawnRuns, valueLabelBoxes } from '../../../../spec-support/chart-drawing.ts';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './burn-up-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './burn-up-chart.samples.ts';

const TAGS = ['bx-burn-up-chart'];

describe('burn-up-chart', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-burn-up-chart with its defaults', async () => {
    const host = await mount('<bx-burn-up-chart></bx-burn-up-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

const DATES = Array.from({ length: 26 }, (_, i) => `2026-10-${String(5 + i).padStart(2, '0')}`);
const rows = (done: readonly number[], scope: number): object[] => DATES.map((date, i) => ({ date, done: done[i] ?? null, scope }));

describe('the end labels of a burn-up chart', () => {
  it.each([
    ['the completed line ends on the scope line before the last date', rows([0, 3, 5, 8, 11, 11, 11, 15, 18, 20, 24, 27, 27, 27, 30, 34, 36, 38, 40], 40)],
    ['the completed line ends on the ideal line', rows([0, 1, 2, 4], 24)],
  ])('shows both end labels where no line passes through them, when %s', async (_, data) => {
    const root = await drawChart('bx-burn-up-chart', { data });
    const labels = valueLabelBoxes(root);
    expect([labels.length, boxesStruck(labels, drawnRuns(root, '.bx-burn-up-chart__line'))]).toEqual([2, 0]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['format', 'size'],
  classes: [
    'bx-burn-up-chart__crosshair', 'bx-burn-up-chart__dot', 'bx-burn-up-chart__dot--s2', 'bx-burn-up-chart__key--ideal', 'bx-burn-up-chart__key--s1',
    'bx-burn-up-chart__key--s2', 'bx-burn-up-chart__line', 'bx-burn-up-chart__line--ideal', 'bx-burn-up-chart__line--s2', 'bx-burn-up-chart__ring',
    'bx-burn-up-chart__tooltip-row',
  ],
});
