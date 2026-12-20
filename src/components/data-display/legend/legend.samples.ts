import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const ITEMS: SampleValue = [
  { label: 'Compute', value: '$7,900' },
  { label: 'Storage', value: '$3,100' },
  { label: 'Network', value: '$1,480' },
  { label: 'Support', value: '$640' },
];

export const samples: readonly Sample[] = [
  { name: 'Horizontal squares', tag: 'cf-legend', settings: { items: ITEMS, label: 'Spend by service' }, html: '' },
  {
    name: 'Vertical dots with values',
    tag: 'cf-legend',
    settings: { items: ITEMS, layout: 'vertical', shape: 'dot', showValues: true, label: 'Spend by service' },
    html: '',
  },
  {
    name: 'Lines and severity colors',
    tag: 'cf-legend',
    settings: {
      shape: 'line',
      label: 'Findings by severity',
      items: [
        { label: 'Critical', slot: 'severity-critical' },
        { label: 'High', slot: 'severity-high' },
        { label: 'Medium', slot: 'severity-medium' },
        { label: 'Low', slot: 'severity-low' },
      ],
    },
    html: '',
  },
];
