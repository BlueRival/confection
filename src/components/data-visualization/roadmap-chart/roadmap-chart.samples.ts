import type { Sample } from '../../../../spec-support/sample.ts';

const LANES = [
  { key: 'security', label: 'Security' },
  { key: 'network', label: 'Networking' },
  { key: 'data', label: 'Data platform' },
  { key: 'identity', label: 'Identity and access' },
  { key: 'onboarding', label: 'Team onboarding' },
];
const INITIATIVES = [
  { id: 'scan', lane: 'security', label: 'Vulnerability scanning for all teams', start: '2026-Q3', end: '2026-Q3', status: 'done' },
  { id: 'images', lane: 'security', label: 'Container image compliance', start: '2026-Q4', end: '2027-Q1', status: 'in-progress' },
  { id: 'binauth', lane: 'security', label: 'Block unsigned images', start: '2027-Q2', end: '2027-Q3', status: 'planned' },
  { id: 'vpn', lane: 'network', label: 'Hub VPN capacity upgrade', start: '2026-Q3', end: '2026-Q4', status: 'in-progress' },
  { id: 'private', lane: 'network', label: 'Private link to on-premises systems', start: '2027-Q1', end: '2027-Q2', status: 'planned' },
  { id: 'export', lane: 'data', label: 'Billing export to analytics', start: '2026-Q3', end: '2026-Q3', status: 'done' },
  { id: 'lake', lane: 'data', label: 'Team data lake template', start: '2026-Q4', end: '2027-Q2', status: 'in-progress' },
  { id: 'share', lane: 'data', label: 'Sharing data between teams', start: '2027-Q3', end: '2027-Q4', status: 'planned' },
  { id: 'sso', lane: 'identity', label: 'Single sign-on for every team', start: '2026-Q3', end: '2026-Q4', status: 'in-progress' },
  { id: 'reviews', lane: 'identity', label: 'Group-based access reviews', start: '2027-Q1', end: '2027-Q2', status: 'planned' },
  { id: 'storefront', lane: 'onboarding', label: 'Storefront workloads', start: '2026-Q3', end: '2027-Q1', status: 'in-progress' },
  { id: 'records', lane: 'onboarding', label: 'Records team workloads', start: '2027-Q1', end: '2027-Q3', status: 'planned' },
  { id: 'booking', lane: 'onboarding', label: 'Booking workloads', start: '2027-Q2', end: '2027-Q4', status: 'planned' },
];

export const samples: readonly Sample[] = [
  {
    name: 'Platform roadmap, five lanes',
    tag: 'cf-roadmap-chart',
    settings: {
      label: 'Platform roadmap, Q3 2026 to Q4 2027',
      today: '2026-10-31',
      lanes: LANES,
      initiatives: INITIATIVES,
      summary: 'The roadmap has 5 lanes and 13 initiatives. 2 are done, 5 are in progress, and 6 are planned.',
    },
    html: '',
  },
  {
    name: 'Two lanes',
    tag: 'cf-roadmap-chart',
    settings: {
      label: 'Security and networking roadmap',
      today: '2026-10-31',
      lanes: LANES.slice(0, 2),
      initiatives: INITIATIVES.filter((i) => i.lane === 'security' || i.lane === 'network'),
      summary: 'Security and Networking have 5 initiatives between them. 1 is done, 2 are in progress, and 2 are planned.',
    },
    html: '',
  },
  {
    name: 'Limited to four quarters',
    tag: 'cf-roadmap-chart',
    settings: {
      label: 'Data platform and identity roadmap, Q4 2026 to Q3 2027',
      from: '2026-Q4',
      to: '2027-Q3',
      today: '2026-10-31',
      lanes: LANES.slice(2, 4),
      initiatives: INITIATIVES.filter((i) => i.lane === 'data' || i.lane === 'identity').filter(
        (i) => i.id !== 'export' && i.id !== 'share' && i.id !== 'sso',
      ),
      summary: 'Data platform and Identity and access have 2 initiatives shown.',
    },
    html: '',
  },
];
