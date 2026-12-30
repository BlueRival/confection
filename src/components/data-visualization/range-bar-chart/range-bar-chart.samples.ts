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
        { label: 'Support agent', values: { low: 42000, high: 58000 } },
        { label: 'Designer', values: { low: 68000, high: 104000 } },
        { label: 'Developer', values: { low: 82000, high: 148000 } },
        { label: 'Product manager', values: { low: 91000, high: 139000 } },
        { label: 'Director', values: { low: 135000, high: 188000 } },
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
        { label: 'January', values: { low: -12, high: 6 } },
        { label: 'February', values: { low: -9, high: 9 } },
        { label: 'March', values: { low: -4, high: 14 } },
        { label: 'April', values: { low: 1, high: 19 } },
        { label: 'May', values: { low: 6, high: 24 } },
        { label: 'June', values: { low: 11, high: 30 } },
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
        { label: 'Search', values: { low: 120, high: 480 } },
        { label: 'Checkout', values: { low: 210, high: 390 } },
        { label: 'Reports', values: { low: null, high: null } },
        { label: 'Sign in', values: { low: 90, high: 160 } },
      ],
      summary: 'Search has the slowest response, 480 ms. Reports has no data for this period.',
    },
    html: '',
  },
];
