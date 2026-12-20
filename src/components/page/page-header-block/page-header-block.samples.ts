import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const LINKS: SampleValue = ['Guides', 'Standards', 'Services', 'Support'].map((label) => ({ label, href: '#' + label.toLowerCase() }));

export const samples: readonly Sample[] = [
  {
    name: 'Navigation with a current page',
    tag: 'cf-page-header-block',
    settings: { site: 'Hosting portal', account: 'Records Department', current: 'Guides', links: LINKS },
    html: '',
  },
  { name: 'Without navigation', tag: 'cf-page-header-block', settings: { site: 'Storefront Operations' }, html: '' },
  {
    name: 'Another current page',
    tag: 'cf-page-header-block',
    settings: { site: 'Hosting portal', account: 'Billing Department', current: 'Standards', links: LINKS },
    html: '',
  },
];
