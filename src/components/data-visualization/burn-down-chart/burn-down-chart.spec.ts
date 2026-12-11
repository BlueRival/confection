import { describe, expect, it } from 'vitest';
import { boxesStruck, drawChart, drawnRuns, valueLabelBoxes } from '../../../../spec-support/chart-drawing.ts';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './burn-down-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './burn-down-chart.samples.ts';

const TAGS = ['bx-burn-down-chart'];

describe('burn-down-chart', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-burn-down-chart with its defaults', async () => {
    const host = await mount('<bx-burn-down-chart></bx-burn-down-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

describe('the end label of a burn-down chart', () => {
  // The remaining line ends on a Friday on the ideal line, which stays level over the weekend that follows.
  it('shows where no line passes through it when the remaining line ends on the ideal line', async () => {
    const data = Array.from({ length: 12 }, (_, i) => ({ date: `2026-10-${String(5 + i).padStart(2, '0')}`, remaining: [36, 32, 28, 24, 20][i] ?? null }));
    const root = await drawChart('bx-burn-down-chart', { total: 36, data });
    const labels = valueLabelBoxes(root);
    expect([labels.length, boxesStruck(labels, drawnRuns(root, '.bx-burn-down-chart__line'))]).toEqual([1, 0]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['format', 'size'],
  classes: [
    'bx-burn-down-chart__crosshair', 'bx-burn-down-chart__dot', 'bx-burn-down-chart__dot--s2', 'bx-burn-down-chart__key--ideal',
    'bx-burn-down-chart__key--s1', 'bx-burn-down-chart__key--s2', 'bx-burn-down-chart__line', 'bx-burn-down-chart__line--ideal',
    'bx-burn-down-chart__line--s2', 'bx-burn-down-chart__ring', 'bx-burn-down-chart__tooltip-row',
  ],
});
