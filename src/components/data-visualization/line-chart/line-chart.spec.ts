import { describe, expect, it, vi } from 'vitest';
import { drawChart } from '../../../../spec-support/chart-drawing.ts';
import { placeBoxes } from '../../../../spec-support/layout.ts';
import { mount } from '../../../../spec-support/mount.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { mockResizes } from '../../../../spec-support/observers.ts';
import { allInside, inside, point, press, textsOf } from '../../../../spec-support/user.ts';
import './line-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';
import { samples } from './line-chart.samples.ts';

describe('line-chart', () => {
  it('renders cf-line-chart with its defaults', async () => {
    const host = await mount('<cf-line-chart></cf-line-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

describe('what a line chart shows beside its lines', () => {
  const data = ['2026-10-01', '2026-10-02', '2026-10-03'].map((date, i) => ({ date, values: { a: 10 + i } }));
  const series = [{ key: 'a', label: 'A' }];
  const note = (date: string): Promise<ShadowRoot> =>
    drawChart('cf-line-chart', {
      data,
      series,
      reference: { value: 11, label: 'Goal' },
      references: [{ value: 12, label: 'Limit' }],
      annotations: [{ date, text: 'Launch' }],
    });

  it('puts the tooltip to the right of the date, and to the left where the right has no room', async () => {
    const layout = placeBoxes({ '.cf-chart-tooltip': [0, 0, 200, 80] });
    const host = await mountElement('cf-line-chart', { data, series });
    const left = (): number => Number.parseFloat(inside(host, '.cf-chart-tooltip').style.getPropertyValue('inset-inline-start'));
    const line = (): number => Number(inside(host, '.cf-line-chart__crosshair').getAttribute('x1'));
    await press(inside(host, '[part="plot"]'), 'Home');
    expect(Math.abs(left() - line() - 14)).toBeLessThan(1);
    await press(inside(host, '[part="plot"]'), 'End');
    expect(Math.abs(left() - line() + 14 + 200)).toBeLessThan(1);
    layout.restore();
  });

  it('draws every reference line, and no note for a date that is not in the data', async () => {
    const drawn = await note('2026-10-02');
    expect([...drawn.querySelectorAll('.cf-reference-line__label')].map((one) => one.textContent)).toEqual(['Goal, 11', 'Limit, 12']);
    expect(drawn.querySelectorAll('.cf-chart-annotation__box')).toHaveLength(1);
    expect((await note('2026-11-30')).querySelectorAll('.cf-chart-annotation__box')).toHaveLength(0);
  });
});

describe('a line chart that loses its width', () => {
  it('ignores a pointer move that arrives after the drawing was taken away because the chart has no width', async () => {
    const resize = mockResizes();
    try {
      const host = await mountElement('cf-line-chart', {
        data: [
          { date: '2026-10-01', values: { a: 10 } },
          { date: '2026-10-02', values: { a: 12 } },
        ],
        series: [{ key: 'a', label: 'A' }],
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
    'cf-line-chart__area--s2',
    'cf-line-chart__area--s3',
    'cf-line-chart__area--s4',
    'cf-line-chart__area--s5',
    'cf-line-chart__area--s6',
    'cf-line-chart__area--s7',
    'cf-line-chart__area--s8',
    'cf-line-chart__crosshair',
    'cf-line-chart__dot--s4',
    'cf-line-chart__dot--s5',
    'cf-line-chart__dot--s6',
    'cf-line-chart__dot--s7',
    'cf-line-chart__dot--s8',
    'cf-line-chart__key--s1',
    'cf-line-chart__key--s2',
    'cf-line-chart__key--s3',
    'cf-line-chart__key--s4',
    'cf-line-chart__key--s5',
    'cf-line-chart__key--s6',
    'cf-line-chart__key--s7',
    'cf-line-chart__key--s8',
    'cf-line-chart__line--s4',
    'cf-line-chart__line--s5',
    'cf-line-chart__line--s6',
    'cf-line-chart__line--s7',
    'cf-line-chart__line--s8',
    'cf-line-chart__tooltip-row',
  ],
});
