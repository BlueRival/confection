import { describe, expect, it, vi } from 'vitest';
import { boxesStruck, drawChart, drawnRuns, valueLabelBoxes } from '../../../../spec-support/chart-drawing.ts';
import { mount } from '../../../../spec-support/mount.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { mockResizes } from '../../../../spec-support/observers.ts';
import { allInside, inside, point, textsOf } from '../../../../spec-support/user.ts';
import './burn-down-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';
import { samples } from './burn-down-chart.samples.ts';

describe('burn-down-chart', () => {
  it('renders cf-burn-down-chart with its defaults', async () => {
    const host = await mount('<cf-burn-down-chart></cf-burn-down-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

describe('the end label of a burn-down chart', () => {
  // The remaining line ends on a Friday on the ideal line, which stays level over the weekend that follows.
  it('shows where no line passes through it when the remaining line ends on the ideal line', async () => {
    const data = Array.from({ length: 12 }, (_, i) => ({
      date: `2026-10-${String(5 + i).padStart(2, '0')}`,
      remaining: [36, 32, 28, 24, 20][i] ?? null,
    }));
    const root = await drawChart('cf-burn-down-chart', { total: 36, data });
    const labels = valueLabelBoxes(root);
    expect([labels.length, boxesStruck(labels, drawnRuns(root, '.cf-burn-down-chart__line'))]).toEqual([1, 0]);
  });

  it('starts the ideal line at the first known value when it has no total', async () => {
    const data = [null, 30, 20, null].map((remaining, i) => ({ date: `2026-10-0${i + 5}`, remaining }));
    const root = await drawChart('cf-burn-down-chart', { data });
    const ideal = root.querySelector('.cf-burn-down-chart__line--ideal')?.getAttribute('d');
    const told = await drawChart('cf-burn-down-chart', { data, total: 30 });
    expect(ideal).toBeTruthy();
    expect(ideal).toBe(told.querySelector('.cf-burn-down-chart__line--ideal')?.getAttribute('d'));
  });
});

describe('a burn-down chart that loses its width', () => {
  it('ignores a pointer move that arrives after the drawing was taken away because the chart has no width', async () => {
    const resize = mockResizes();
    try {
      const host = await mountElement('cf-burn-down-chart', {
        total: 36,
        data: [
          { date: '2026-10-05', remaining: 36 },
          { date: '2026-10-06', remaining: 30 },
        ],
      });
      await resize(900);
      const area = inside(host, '.cf-chart-axis__hit');
      await resize(0);
      expect(allInside(host, '.cf-chart-axis__svg')).toHaveLength(0);
      await point(area, 'pointermove', { clientX: 500, clientY: 50 });
      expect(textsOf(host, '[aria-live="polite"]').join('')).toBe('');
    } finally {
      vi.unstubAllGlobals();
    }
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  classes: [
    'cf-burn-down-chart__crosshair',
    'cf-burn-down-chart__dot--s2',
    'cf-burn-down-chart__key--ideal',
    'cf-burn-down-chart__key--s1',
    'cf-burn-down-chart__key--s2',
    'cf-burn-down-chart__line--s2',
    'cf-burn-down-chart__tooltip-row',
  ],
});
