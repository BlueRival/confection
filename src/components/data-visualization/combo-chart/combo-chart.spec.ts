import { describe, expect, it } from 'vitest';
import { barBoxes, drawChart } from '../../../../spec-support/chart-drawing.ts';
import { mount } from '../../../../spec-support/mount.ts';
import './combo-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';
import { samples } from './combo-chart.samples.ts';

describe('combo-chart', () => {
  it('renders cf-combo-chart with its defaults', async () => {
    const host = await mount('<cf-combo-chart></cf-combo-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

describe('the bars of a combo chart', () => {
  const draw = (values: readonly Record<string, number | null>[], bars: readonly string[]): Promise<ShadowRoot> =>
    drawChart('cf-combo-chart', {
      data: values.map((one, i) => ({ label: `M${i}`, values: one })),
      series: bars.map((key) => ({ key, label: key, type: 'bar' })),
    });
  const yOf = (element: Element | undefined): number => Number(element?.getAttribute('y'));

  it('hang below the zero line for a negative value, with the value below the bar', async () => {
    const root = await draw([{ a: 40 }, { a: -40 }], ['a']);
    const ends = [...root.querySelectorAll('.cf-chart-axis__grid')].map((line) => Number(line.getAttribute('y1')));
    const [above, below] = [...root.querySelectorAll('.cf-combo-chart__value')];
    expect([above?.textContent, below?.textContent]).toEqual(['40', '-40']);
    expect(yOf(above)).toBeLessThan(Math.min(...ends));
    expect(yOf(below)).toBeGreaterThan(Math.max(...ends));
  });

  it('stand side by side for two series, without values over them, and leave a missing one out', async () => {
    const root = await draw(
      [
        { a: 10, b: 20 },
        { a: 30, b: null },
      ],
      ['a', 'b'],
    );
    const boxes = barBoxes(root, '.cf-combo-chart__bar');
    expect(boxes).toHaveLength(3);
    expect(boxes[1]?.x0).toBeGreaterThanOrEqual(boxes[0]?.x1 ?? Number.NaN);
    expect(root.querySelectorAll('.cf-combo-chart__value')).toHaveLength(0);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  classes: [
    'cf-combo-chart__bar--active',
    'cf-combo-chart__bar--s2',
    'cf-combo-chart__bar--s4',
    'cf-combo-chart__bar--s5',
    'cf-combo-chart__bar--s6',
    'cf-combo-chart__bar--s7',
    'cf-combo-chart__bar--s8',
    'cf-combo-chart__dot--s3',
    'cf-combo-chart__dot--s4',
    'cf-combo-chart__dot--s5',
    'cf-combo-chart__dot--s6',
    'cf-combo-chart__dot--s7',
    'cf-combo-chart__dot--s8',
    'cf-combo-chart__key--bar',
    'cf-combo-chart__key--s1',
    'cf-combo-chart__key--s2',
    'cf-combo-chart__key--s3',
    'cf-combo-chart__key--s4',
    'cf-combo-chart__key--s5',
    'cf-combo-chart__key--s6',
    'cf-combo-chart__key--s7',
    'cf-combo-chart__key--s8',
    'cf-combo-chart__line--s3',
    'cf-combo-chart__line--s4',
    'cf-combo-chart__line--s5',
    'cf-combo-chart__line--s6',
    'cf-combo-chart__line--s7',
    'cf-combo-chart__line--s8',
    'cf-combo-chart__tooltip-row',
  ],
});
