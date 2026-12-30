import type { Example } from '../../spec-support/sample.ts';

const WAVE = [0, 38, -22, 61, 14, -47, 29, -8, 52, -31, 17, 44, -19, 6];
const day = (i: number): string => `2026-10-${String(i + 1).padStart(2, '0')}`;
const wave = (i: number): number => WAVE.at(i % WAVE.length) ?? 0;
const month = (valueOn: (i: number) => number | null): { label: string; value: number | null }[] =>
  Array.from({ length: 30 }, (_, i) => ({ label: day(i), value: valueOn(i) }));
const backup = (i: number): number => Math.min(99.5, Math.round((71 + 0.95 * i + wave(i + 2) / 12) * 10) / 10);

export const example: Example = {
  title: 'Small charts in text',
  group: 'Charts',
  description:
    'A trend as small as a line of text, for a table cell, a card or a sentence. It is a `chart` with `display="spark"`: no axes, no legend and no table. Any type works: a line, an area, bars, or bars with a line. With `expandable` a press on it opens the full chart.',
  samples: [
    {
      name: 'A line that opens the full chart',
      tag: 'cf-chart',
      settings: {
        display: 'spark',
        expandable: true,
        type: 'line',
        label: 'Spend, last 30 days',
        format: 'currency',
        data: month((i) => Math.round(1210 + 26 * i + wave(i))),
      },
      html: '',
    },
    {
      name: 'An area',
      tag: 'cf-chart',
      settings: {
        display: 'spark',
        type: 'area',
        label: 'Open findings, last 30 days',
        color: 2,
        data: month((i) => Math.round(88 - 1.3 * i + wave(i + 3) / 6)),
      },
      html: '',
    },
    {
      name: 'A percent on a scale from 0 to 100, with a goal and a gap, large',
      tag: 'cf-chart',
      settings: {
        display: 'spark',
        type: 'line',
        label: 'Backup success, last 30 days',
        format: 'percent',
        size: 'lg',
        min: 0,
        max: 100,
        references: [{ value: 90, label: 'Goal' }],
        color: 3,
        data: month((i) => (i >= 12 && i <= 14 ? null : backup(i))),
      },
      html: '',
    },
  ],
};
