import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const items: SampleValue[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'eligibility', label: 'Eligibility' },
  { id: 'who-can-apply', label: 'Who can apply', level: 3 },
  { id: 'documents', label: 'Documents', level: 3 },
  { id: 'fees', label: 'Fees' },
  { id: 'contact', label: 'Contact' },
];

export const samples: readonly Sample[] = [
  { name: 'Sections with the current one marked', tag: 'cf-in-page-navigation', settings: { items, current: 'eligibility' }, html: '' },
  {
    name: 'Custom heading and label',
    tag: 'cf-in-page-navigation',
    settings: { items: items.slice(0, 3), heading: 'In this guide', label: 'Guide sections', current: 'overview' },
    html: '',
  },
  { name: 'Sticky list with sub sections', tag: 'cf-in-page-navigation', settings: { items, sticky: true, current: 'documents' }, html: '' },
];
