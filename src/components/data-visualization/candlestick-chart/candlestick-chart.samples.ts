import type { Sample } from '../../../../spec-support/sample.ts';

// A price that moves by the same small steps every time the samples are drawn.
const STEPS = [3, -2, 4, 1, -5, 2, 6, -3, -1, 5, 0, -4, 3, 2, -2, 4, -6, 1, 3, 2, -1, 4, -3, 5];
const daily = STEPS.map((step, i) => {
  const open = 62 + STEPS.slice(0, i).reduce((sum, s) => sum + s, 0);
  const close = open + step;
  return {
    label: `Sep ${i + 1}`,
    values: { open, high: Math.max(open, close) + 1 + (i % 3), low: Math.min(open, close) - 1 - (i % 2), close },
  };
});

export const samples: readonly Sample[] = [
  {
    name: 'Share price by week',
    tag: 'cf-candlestick-chart',
    settings: {
      label: 'Share price by week',
      format: 'currency',
      categoryLabel: 'Week',
      data: [
        { label: 'Mar 2', values: { open: 102, high: 109, low: 99, close: 107 } },
        { label: 'Mar 9', values: { open: 107, high: 111, low: 103, close: 104 } },
        { label: 'Mar 16', values: { open: 104, high: 106, low: 94, close: 96 } },
        { label: 'Mar 23', values: { open: 96, high: 105, low: 95, close: 103 } },
        { label: 'Mar 30', values: { open: 103, high: 108, low: 100, close: 103 } },
        { label: 'Apr 6', values: { open: 103, high: 118, low: 102, close: 116 } },
      ],
      annotations: [{ at: 'Mar 16', text: 'Results below forecast' }],
      summary: 'The share price closed at $116 in the week of April 6, its highest close in the period.',
    },
    html: '',
  },
  {
    name: 'Electricity price by day, 24 days, large',
    tag: 'cf-candlestick-chart',
    settings: {
      label: 'Electricity price by day',
      format: 'currency',
      size: 'lg',
      categoryLabel: 'Day',
      data: daily,
      references: [{ value: 75, label: 'Price limit', variant: 'threshold' }],
      summary: 'The price rose from $62 to $80 over 24 days.',
    },
    html: '',
  },
  {
    name: 'Exchange rate by month, one with no data, small',
    tag: 'cf-candlestick-chart',
    settings: {
      label: 'Exchange rate by month',
      size: 'sm',
      categoryLabel: 'Month',
      openLabel: 'First',
      highLabel: 'Highest',
      lowLabel: 'Lowest',
      closeLabel: 'Last',
      data: [
        { label: 'January', values: { open: 1.08, high: 1.12, low: 1.07, close: 1.11 } },
        { label: 'February', values: { open: 1.11, high: 1.13, low: 1.05, close: 1.06 } },
        { label: 'March', values: { open: null, high: null, low: null, close: null } },
        { label: 'April', values: { open: 1.07, high: 1.1, low: 1.04, close: 1.09 } },
      ],
      summary: 'The rate ended April at 1.09. March has no data.',
    },
    html: '',
  },
];
