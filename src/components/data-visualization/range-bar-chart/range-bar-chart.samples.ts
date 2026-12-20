import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Salary range by role',
    tag: 'cf-range-bar-chart',
    settings: {
      label: 'Salary range by role',
      format: 'currency',
      categoryLabel: 'Role',
      lowLabel: 'Lowest salary',
      highLabel: 'Highest salary',
      data: [
        { label: 'Support agent', from: 42000, to: 58000 },
        { label: 'Designer', from: 68000, to: 104000 },
        { label: 'Developer', from: 82000, to: 148000 },
        { label: 'Product manager', from: 91000, to: 139000 },
        { label: 'Director', from: 135000, to: 188000 },
      ],
      summary: 'Developer has the widest salary range, from $82,000 to $148,000.',
    },
    html: '',
  },
  {
    name: 'Temperature range by month, below and above zero, color 2',
    tag: 'cf-range-bar-chart',
    settings: {
      label: 'Temperature range by month',
      unit: 'C',
      color: 2,
      size: 'sm',
      categoryLabel: 'Month',
      lowLabel: 'Coldest night',
      highLabel: 'Warmest day',
      data: [
        { label: 'January', from: -12, to: 6 },
        { label: 'February', from: -9, to: 9 },
        { label: 'March', from: -4, to: 14 },
        { label: 'April', from: 1, to: 19 },
        { label: 'May', from: 6, to: 24 },
        { label: 'June', from: 11, to: 30 },
      ],
      summary: 'January had the coldest night, -12 C, and June had the warmest day, 30 C.',
    },
    html: '',
  },
  {
    name: 'Response time by service, one with no data, large',
    tag: 'cf-range-bar-chart',
    settings: {
      label: 'Response time by service',
      unit: 'ms',
      color: 4,
      size: 'lg',
      categoryLabel: 'Service',
      lowLabel: 'Fastest response',
      highLabel: 'Slowest response',
      data: [
        { label: 'Search', from: 120, to: 480 },
        { label: 'Checkout', from: 210, to: 390 },
        { label: 'Reports', from: null, to: null },
        { label: 'Sign in', from: 90, to: 160 },
      ],
      summary: 'Search has the slowest response, 480 ms. Reports has no data for this period.',
    },
    html: '',
  },
];
