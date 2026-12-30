import { describe, expect, it } from 'vitest';
import './candlestick-chart.tsx';
import { checkReading, readKeys } from '../../../../spec-support/chart-reading.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { drawn } from '../../../../spec-support/drawn.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import { placeBoxes } from '../../../../spec-support/layout.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { inside, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './candlestick-chart.samples.ts';

const TAG = 'cf-candlestick-chart';
const RISE = { label: 'A', values: { open: 20, high: 40, low: 10, close: 30 } };
const FALL = { label: 'B', values: { open: 30, high: 40, low: 10, close: 20 } };
const SAME = { label: 'C', values: { open: 20, high: 40, low: 10, close: 20 } };

const numbers = (mark: Element | null, ...names: string[]): number[] => names.map((name) => Number(mark?.getAttribute(name)));
const bodies = (root: ParentNode): number[][] =>
  [...root.querySelectorAll('.cf-candlestick-chart__body')].map((body) => numbers(body, 'y', 'height'));
const kinds = (root: ParentNode): string[] =>
  [...root.querySelectorAll('.cf-candlestick-chart__candle')].map((candle) => /candle--(\w+)/.exec(candle.getAttribute('class') ?? '')?.[1] ?? '');

const names = async (data: Record<string, SettingValue>[]): Promise<string[]> => textsOf(await mountElement(TAG, { data }), '.cf-legend__label');

describe('candlestick-chart', () => {
  checkReading(samples);

  it('reads the direction and the four values of a period, and tells the page once for each move', async () => {
    const host = await mountElement(TAG, { data: [RISE, FALL, SAME, { label: 'D', values: { open: 1 } }] });
    const { texts, told } = await readKeys(host, ['ArrowRight', 'ArrowRight', 'ArrowRight', 'ArrowRight']);
    expect(texts).toEqual([
      'A, Rise: Open 20, High 40, Low 10, Close 30',
      'B, Fall: Open 30, High 40, Low 10, Close 20',
      'C, Unchanged: Open 20, High 40, Low 10, Close 20',
      'D: No data',
    ]);
    Reflect.set(host, 'size', 'lg');
    await rendered();
    expect(told).toEqual([
      { index: 0, ...RISE },
      { index: 1, ...FALL },
      { index: 2, ...SAME },
      { index: 3, label: 'D', values: {} },
    ]);
  });

  it('draws the line from the highest to the lowest value and the body from the first to the last', async () => {
    const root = await drawn(TAG, { data: [RISE] }, [600, 300]);
    const [top = 0, bottom = 0] = numbers(root.querySelector('.cf-candlestick-chart__line'), 'y1', 'y2');
    const [[y = 0, height = 0] = []] = bodies(root);
    const unit = (bottom - top) / 30;
    expect(unit).toBeGreaterThan(0);
    // The line around the body is 2 px wide, half of it inside: 1 px on every side.
    expect(y - 1).toBeCloseTo(top + 10 * unit, 3);
    expect(height + 2).toBeCloseTo(10 * unit, 3);
  });

  it('gives a rise, a fall, and no change each its own kind of candle', async () => {
    const root = await drawn(TAG, { data: [RISE, FALL, SAME] }, [600, 300]);
    expect(kinds(root)).toEqual(['rise', 'fall', 'unchanged']);
    const [rise, fall, same] = bodies(root);
    expect(rise).toEqual(fall);
    expect(same?.[1]).toBe(1);
  });

  it('names in the key only the kinds of candles it has', async () => {
    expect(await names([RISE, RISE])).toEqual(['Rise']);
    expect(await names([SAME, FALL, RISE])).toEqual(['Rise', 'Fall', 'Unchanged']);
    expect(await names([{ label: 'D' }])).toEqual([]);
  });

  it('starts its axis near the lowest value, not at zero', async () => {
    const root = await drawn(TAG, { data: [{ label: 'A', values: { open: 920, high: 1000, low: 900, close: 980 } }] }, [600, 300]);
    expect(root.querySelector('.cf-chart-axis__tick')?.textContent).toBe('900');
  });

  it('leaves the place of a period empty when one of its values is missing or is not a number, also when no period has values', async () => {
    const broken = [
      { ...RISE, values: { ...RISE.values, open: null } },
      { ...RISE, values: { ...RISE.values, high: 'high' } },
      { ...RISE, values: { ...RISE.values, low: Number.NaN } },
      { label: 'D', values: { open: 1, high: 2, low: 1 } },
      { label: 'E' },
    ];
    const root = await drawn(TAG, { data: broken }, [600, 300]);
    expect(kinds(root)).toEqual([]);
    expect(root.querySelectorAll('.cf-chart-axis__hit')).toHaveLength(5);
    expect(root.innerHTML).not.toMatch(/NaN|Infinity/);
    expect(kinds(await drawn(TAG, { data: [RISE, ...broken, FALL] }, [600, 300]))).toEqual(['rise', 'fall']);
  });

  it('draws a candle when all its values are the same', async () => {
    const root = await drawn(TAG, { data: [{ label: 'A', values: { open: 5, high: 5, low: 5, close: 5 } }] }, [600, 300]);
    expect(kinds(root)).toEqual(['unchanged']);
    expect(root.innerHTML).not.toMatch(/NaN|Infinity/);
  });

  it('puts the tooltip beside the candle it describes when there is no room above or below', async () => {
    const layout = placeBoxes({ '.cf-chart-tooltip': [0, 0, 100, 120] });
    try {
      const host = await mountElement(TAG, { data: [RISE, FALL] });
      Object.defineProperties(inside(host, '[part="plot"]'), { clientWidth: { value: 960 }, clientHeight: { value: 280 } });
      const [middle = 0] = numbers(host.shadowRoot?.querySelector('.cf-candlestick-chart__candle--fall line') ?? null, 'x1');
      await readKeys(host, ['ArrowRight', 'ArrowRight']);
      const left = Number.parseFloat(inside(host, '.cf-chart-tooltip').style.getPropertyValue('inset-inline-start'));
      // The body reaches 12 px from the middle, and the tooltip keeps a gap from it.
      expect(left).toBeGreaterThan(middle + 16);
    } finally {
      layout.restore();
    }
  });

  it('shows the four values by name in the tooltip and in the table, under the names the page gives', async () => {
    const host = await mountElement(TAG, {
      data: [RISE, { label: 'B' }],
      categoryLabel: 'Week',
      openLabel: 'First',
      highLabel: 'Top',
      lowLabel: 'Bottom',
      closeLabel: 'Last',
    });
    expect(textsOf(host, 'th, td')).toEqual([
      'Week',
      'First',
      'Top',
      'Bottom',
      'Last',
      'A',
      '20',
      '40',
      '10',
      '30',
      'B',
      'No data',
      'No data',
      'No data',
      'No data',
    ]);
    await readKeys(host, ['ArrowRight']);
    expect(textsOf(host, '[part="tooltip"] dt, [part="tooltip"] dd')).toEqual(['First', '20', 'Top', '40', 'Bottom', '10', 'Last', '30']);
  });
});

checkContract(import.meta.dirname, samples, { parts: ['tooltip'], classes: ['cf-candlestick-chart__tip', 'cf-candlestick-chart__tip-value'] });
