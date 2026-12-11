import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const LINKS: SampleValue = ['Guides', 'Standards', 'Services', 'Support'].map((label) => ({ label, href: '#' + label.toLowerCase() }));

export const samples: readonly Sample[] = [
  { name: 'Navigation with a current page', tag: 'bx-page-header-block', settings: { site: 'Cloud Platform', account: 'Records Department', current: 'Guides', links: LINKS }, html: '' },
  { name: 'Without navigation', tag: 'bx-page-header-block', settings: { site: 'Storefront Operations' }, html: '' },
  { name: 'Another current page', tag: 'bx-page-header-block', settings: { site: 'Cloud Platform', account: 'Billing Department', current: 'Standards', links: LINKS }, html: '' },
];
