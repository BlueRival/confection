import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const group = (heading: string, labels: readonly string[]): SampleValue => ({
  heading,
  links: labels.map((label) => ({ label, href: '#' + label.toLowerCase().replace(/ /g, '-') })),
});
const GROUPS: SampleValue[] = [
  group('Team services', ['Request a project', 'Cloud billing', 'Security reviews', 'Training']),
  group('Standards', ['Landing zone policy', 'Accessibility standard', 'Naming conventions']),
  group('Support', ['Service desk', 'Report an incident', 'Office hours', 'Status page']),
  group('About', ['Leadership', 'Careers', 'News']),
];

export const samples: readonly Sample[] = [
  {
    name: 'Four link groups with a legal line',
    tag: 'cf-page-footer-block',
    settings: { account: 'Records Department', legal: 'Copyright 2026 Example Organization. Page last updated October 28, 2026.', groups: GROUPS },
    html: '',
  },
  {
    name: 'Two link groups',
    tag: 'cf-page-footer-block',
    settings: { account: 'Platform team', groups: GROUPS.slice(0, 2), headingLevel: 3 },
    html: '',
  },
  {
    name: 'Content in the slots',
    tag: 'cf-page-footer-block',
    settings: { groups: GROUPS.slice(2, 3) },
    html: '<strong slot="identifier">Storefront Operations</strong><span slot="legal">Copyright 2026 Example Organization. All rights reserved.</span>',
  },
];
