import { describe, expect, it } from 'vitest';
import { drawChart } from '../../../../spec-support/chart-drawing.ts';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './radar-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './radar-chart.samples.ts';

const TAGS = ['bx-radar-chart'];

describe('radar-chart', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-radar-chart with its defaults', async () => {
    const host = await mount('<bx-radar-chart></bx-radar-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

describe('the ring values of a radar chart', () => {
  // The first axis is the top spoke, and its points are drawn on it with a ring of 6 px around each.
  it('start beside the top spoke, clear of the points on it', async () => {
    const data = ['Identity', 'Network', 'Data', 'Logging', 'Compliance'].map((label, i) => ({ label, values: { score: 75 - i } }));
    const root = await drawChart('bx-radar-chart', { data, series: [{ key: 'score', label: 'Score' }] });
    const spoke = Number(root.querySelector('.bx-radar-chart__dot')?.getAttribute('cx'));
    const ticks = [...root.querySelectorAll('.bx-radar-chart__tick')].map((tick) => [tick.getAttribute('text-anchor'), Number(tick.getAttribute('x')) - spoke]);
    expect(ticks).toEqual(ticks.map(() => ['start', 10]));
    expect(ticks.length).toBeGreaterThan(1);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['format', 'max', 'size'],
  classes: [
    'bx-radar-chart__area', 'bx-radar-chart__area--s2', 'bx-radar-chart__dot', 'bx-radar-chart__dot--s2', 'bx-radar-chart__key--s1',
    'bx-radar-chart__key--s2', 'bx-radar-chart__note', 'bx-radar-chart__ring', 'bx-radar-chart__ring-dot', 'bx-radar-chart__spoke',
    'bx-radar-chart__spoke--active', 'bx-radar-chart__tick', 'bx-radar-chart__tooltip-row',
  ],
});
