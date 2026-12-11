import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const ITEMS: SampleValue = [
  { label: 'storefront-prod', value: '$12,480', percent: 100 },
  { label: 'analytics-prod', value: '$8,340', percent: 67 },
  { label: 'billing-export', value: '$2,115', percent: 17 },
  { label: 'storefront-test', value: '$1,920', percent: 15 },
  { label: 'audit-archive', value: '$960', percent: 8 },
];

export const samples: readonly Sample[] = [
  { name: 'Ranked by spend', tag: 'bx-ranked-bar-list', settings: { items: ITEMS, label: 'Spend by project' }, html: '' },
  { name: 'Numbered', tag: 'bx-ranked-bar-list', settings: { items: ITEMS, numbered: true, label: 'Top projects' }, html: '' },
  { name: 'Small, short list', tag: 'bx-ranked-bar-list', settings: { items: [{ label: 'Chrome', value: '58%', percent: 58 }, { label: 'Safari', value: '27%', percent: 27 }, { label: 'Firefox', value: '9%', percent: 9 }], size: 'small', label: 'Visits by browser' }, html: '' },
];
