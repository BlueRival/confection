// The numbers of every chart: the ticks of an axis, the text of a value, and the shape of a bar.
import { readerFor } from './language/reader.ts';
import { describe, expect, it } from 'vitest';
import { bandScale, barPath, formatValue, linearScale, niceTicks, tickFormat, wrapLabel } from './chart.helpers.ts';
import type { FormatOptions } from './chart.helpers.ts';

const axis = (min: number, max: number, options?: FormatOptions): string[] => {
  const ticks = niceTicks(min, max);
  return ticks.map(tickFormat(ticks, options));
};

describe('the bands of a category axis', () => {
  it('gives each category an equal slot, a mark narrower than the slot, and a centered mark, with defaults when no options are given', () => {
    const scale = bandScale(4, [0, 100]);
    expect([scale.band, scale.mark, scale.start(1), scale.center(1)]).toEqual([25, 17.5, 25, 37.5]);
    expect(bandScale(1, [0, 400], { padding: 0, maxMark: 50 }).mark).toBe(50);
  });

  it('has one slot for no categories', () => {
    expect(bandScale(0, [0, 100]).band).toBe(100);
  });
});

describe('the ticks of an axis', () => {
  it('covers the values in clean steps, with a zero when they cross it, and still has a range when every value is the same', () => {
    expect(niceTicks(-7, 12)).toEqual([-10, -5, 0, 5, 10, 15]);
    expect(niceTicks(0, 100, 4)).toEqual([0, 25, 50, 75, 100]);
    expect(niceTicks(5, 5).at(-1)).toBeGreaterThan(5);
    expect(
      Object.is(
        niceTicks(-0.6, 0.4).find((tick) => Math.abs(tick) < 0.01),
        0,
      ),
    ).toBe(true);
  });

  it('writes every tick as the value it stands at, with the decimals the steps need and no more', () => {
    expect(axis(0, 0.7)).toEqual(['0', '0.2', '0.4', '0.6', '0.8']);
    expect(axis(-0.6, 0.4)).toEqual(['-0.6', '-0.4', '-0.2', '0', '0.2', '0.4']);
    expect(axis(0, 0.04)).toEqual(['0', '0.01', '0.02', '0.03', '0.04']);
    expect(axis(0, 1_234_567)).toEqual(['0', '250K', '500K', '750K', '1M', '1.25M']);
    expect(axis(0, 40_000)).toEqual(['0', '10K', '20K', '30K', '40K']);
    expect(axis(0, 2, { format: 'currency' })).toEqual(['$0.00', '$0.50', '$1.00', '$1.50', '$2.00']);
    expect(axis(0, 200, { format: 'currency' })).toEqual(['$0', '$50', '$100', '$150', '$200']);
    expect(axis(0, 0.2, { format: 'percent' })).toEqual(['0%', '0.05%', '0.1%', '0.15%', '0.2%']);
    expect(axis(0, 8, { unit: 'ms' })).toEqual(['0 ms', '2 ms', '4 ms', '6 ms', '8 ms']);
  });
});

describe('the text of a value', () => {
  it('keeps the decimals of a small value, and writes a value of 100 or more as a whole number', () => {
    expect([0.5, 1.4, 12.34, 99.5, 123.6, 1234.56, 5, 0, -0.25].map((v) => formatValue(v))).toEqual([
      '0.5',
      '1.4',
      '12.3',
      '99.5',
      '124',
      '1,235',
      '5',
      '0',
      '-0.25',
    ]);
    expect([4.5, 12.34, 5, 1234.56].map((v) => formatValue(v, { format: 'currency' }))).toEqual(['$4.50', '$12.34', '$5', '$1,235']);
    expect(formatValue(1.4, { digits: 0 })).toBe('1');
  });

  it('writes the unit and the percent sign, and says "No data" for a value that is missing or is no number', () => {
    expect([formatValue(12, { unit: 'ms' }), formatValue(87.25, { format: 'percent' }), formatValue(12_400, { compact: true })]).toEqual([
      '12 ms',
      '87.3%',
      '12.4K',
    ]);
    expect([null, undefined, Number.NaN].map((v) => formatValue(v, { unit: 'ms' }))).toEqual(['No data', 'No data', 'No data']);
  });
});

describe('the shape of a bar', () => {
  it('rounds the end away from the base line: the top of a bar that goes up, the bottom of one that goes down, the right of a horizontal one', () => {
    expect(barPath(0, 0, 20, 50)).toBe('M0,50V4Q0,0 4,0H16Q20,0 20,4V50Z');
    expect(barPath(0, 0, 20, 50, { down: true })).toBe('M0,0V46Q0,50 4,50H16Q20,50 20,46V0Z');
    expect(barPath(0, 0, 50, 20, { horizontal: true })).toBe('M0,0H46Q50,0 50,4V16Q50,20 46,20H0Z');
  });

  it('draws nothing for a bar with no size', () => {
    expect([barPath(0, 0, 20, 0), barPath(0, 0, 20, 0, { down: true }), barPath(0, 0, -5, 20, { horizontal: true })]).toEqual(['', '', '']);
  });
});

describe('the place and the name of a mark', () => {
  it('puts a value in proportion between the ends of the range, and at its start when the scale has no length', () => {
    expect([0, 5, 10].map(linearScale([0, 10], [100, 0]))).toEqual([100, 50, 0]);
    expect(linearScale([3, 3], [40, 90])(3)).toBe(40);
  });

  it('breaks a long name at a space into two lines, and ends a name that still does not fit with dots', () => {
    expect(wrapLabel('Virtual machines', 10)).toEqual(['Virtual', 'machines']);
    expect(wrapLabel('Monthly cloud spend by project', 10).at(-1)).toMatch(/\.\.\.$/);
    expect(wrapLabel('Incomprehensibilities', 10)).toEqual(['Incompreh...']);
  });
});

const amount = (formats: string): string => formatValue(12.5, { format: 'currency', reader: readerFor('en', formats) }).replace(/\s/g, ' ');

describe('an amount of money', () => {
  it('is in the currency of the formats, with the digits that the currency has, and else in US dollars', () => {
    expect([amount(''), amount('uk'), amount('europe'), amount('currency: JPY')]).toEqual(['$12.50', '\u00a312.50', '\u20ac12,50', '\u00a513']);
  });
});
