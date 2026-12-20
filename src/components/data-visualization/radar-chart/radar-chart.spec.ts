import { describe, expect, it, vi } from 'vitest';
import { drawChart } from '../../../../spec-support/chart-drawing.ts';
import { mount } from '../../../../spec-support/mount.ts';
import './radar-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';
import { samples } from './radar-chart.samples.ts';
import { mockResizes } from '../../../../spec-support/observers.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, inside, point, textsOf } from '../../../../spec-support/user.ts';

describe('radar-chart', () => {
  it('renders cf-radar-chart with its defaults', async () => {
    const host = await mount('<cf-radar-chart></cf-radar-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

describe('the ring values of a radar chart', () => {
  // The first axis is the top spoke, and its points are drawn on it with a ring of 6 px around each.
  it('start beside the top spoke, clear of the points on it', async () => {
    const data = ['Identity', 'Network', 'Data', 'Logging', 'Compliance'].map((label, i) => ({ label, values: { score: 75 - i } }));
    const root = await drawChart('cf-radar-chart', { data, series: [{ key: 'score', label: 'Score' }] });
    const spoke = Number(root.querySelector('.cf-radar-chart__dot')?.getAttribute('cx'));
    const ticks = [...root.querySelectorAll('.cf-radar-chart__tick')].map((tick) => [
      tick.getAttribute('text-anchor'),
      Number(tick.getAttribute('x')) - spoke,
    ]);
    expect(ticks).toEqual(ticks.map(() => ['start', 10]));
    expect(ticks.length).toBeGreaterThan(1);
  });

  it('show the decimals of a scale below 1, so no two rings have the same value', async () => {
    const data = ['Identity', 'Network', 'Data'].map((label) => ({ label, values: { score: 0.8 } }));
    const root = await drawChart('cf-radar-chart', { data, series: [{ key: 'score', label: 'Score' }] });
    const texts = [...root.querySelectorAll('.cf-radar-chart__tick')].map((tick) => tick.textContent);
    expect(texts[0]).toBe('0.8');
    expect(new Set(texts).size).toBe(texts.length);
  });
});

const written = async (second: string): Promise<string | undefined> => {
  const data = ['Network', second, 'Logging', 'Compliance'].map((label) => ({ label, values: { score: 50 } }));
  const root = await drawChart('cf-radar-chart', { data, series: [{ key: 'score', label: 'Score' }] }, 420);
  return [...root.querySelectorAll('svg text:not(.cf-radar-chart__tick)')].map((one) =>
    [...one.querySelectorAll('tspan')].map((line) => line.textContent).join(' '),
  )[1];
};

describe('the names of the axes of a radar chart', () => {
  it('are written whole on a narrow drawing, also when a cut name would leave more room, and cut only where a word is longer than a line', async () => {
    expect(await written('Identity and access management controls')).toBe('Identity and access management controls');
    expect(await written('Interoperability-and-identity-management')).toMatch(/^Inter.*\.\.\.$/);
  });
});

describe('a radar chart that loses its width', () => {
  it('ignores a pointer move that arrives after the drawing was taken away because the chart has no width', async () => {
    const resize = mockResizes();
    try {
      const data = ['Identity', 'Network', 'Data'].map((label) => ({ label, values: { score: 50 } }));
      const host = await mountElement('cf-radar-chart', { data, series: [{ key: 'score', label: 'Score' }] });
      await resize(400);
      const area = inside(host, '.cf-chart-axis__hit');
      await resize(0);
      expect(allInside(host, '.cf-chart-axis__svg')).toHaveLength(0);
      await point(area, 'pointermove', { clientX: 200, clientY: 50 });
      expect(textsOf(host, '[aria-live="polite"]').join('')).toBe('');
    } finally {
      vi.unstubAllGlobals();
    }
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  classes: [
    'cf-radar-chart__key--s1',
    'cf-radar-chart__key--s2',
    'cf-radar-chart__note',
    'cf-radar-chart__spoke--active',
    'cf-radar-chart__tooltip-row',
  ],
});
