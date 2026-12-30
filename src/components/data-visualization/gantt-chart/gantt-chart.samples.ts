import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

// A plan to move workloads to the cloud, January 2026 to September 2027. Today is fixed so the same dates show on every load.
const PHASES = [
  { key: 'assess', label: 'Assess' },
  { key: 'landing', label: 'Landing zone' },
  { key: 'wave1', label: 'Wave 1: storefront and invoices' },
  { key: 'wave2', label: 'Wave 2: orders and bookings' },
  { key: 'retire', label: 'Retire on-premises' },
];
const TASKS: Array<{ [key: string]: SampleValue }> = [
  { id: 'a1', series: 'assess', label: 'Inventory on-premises workloads', start: '2026-01-12', end: '2026-02-20', progress: 100 },
  { id: 'a2', series: 'assess', label: 'Classify data and set targets', start: '2026-02-09', end: '2026-03-27', progress: 100, dependsOn: ['a1'] },
  { id: 'a3', series: 'assess', label: 'Approve the migration plan', start: '2026-03-31', milestone: true, dependsOn: ['a2'] },
  {
    id: 'l1',
    series: 'landing',
    label: 'Create the project folder and projects',
    start: '2026-04-06',
    end: '2026-04-30',
    progress: 100,
    dependsOn: ['a3'],
  },
  { id: 'l2', series: 'landing', label: 'Connect the network to the hub', start: '2026-05-04', end: '2026-06-12', progress: 100, dependsOn: ['l1'] },
  { id: 'l3', series: 'landing', label: 'Set up identity and access', start: '2026-05-04', end: '2026-06-26', progress: 100, dependsOn: ['l1'] },
  {
    id: 'l4',
    series: 'landing',
    label: 'Security review of the landing zone',
    start: '2026-06-29',
    end: '2026-07-24',
    progress: 100,
    dependsOn: ['l2', 'l3'],
  },
  { id: 'w1a', series: 'wave1', label: 'Move the invoices database', start: '2026-08-03', end: '2026-09-18', progress: 100, dependsOn: ['l4'] },
  { id: 'w1b', series: 'wave1', label: 'Move the storefront portal', start: '2026-08-24', end: '2026-11-13', progress: 85, dependsOn: ['l4'] },
  { id: 'w1c', series: 'wave1', label: 'Rehearse the cutover', start: '2026-11-16', end: '2026-11-25', progress: 0, dependsOn: ['w1b'] },
  { id: 'w1d', series: 'wave1', label: 'Wave 1 go-live', start: '2026-12-07', milestone: true, dependsOn: ['w1c'] },
  { id: 'w2a', series: 'wave2', label: 'Move the order application', start: '2027-01-11', end: '2027-04-02', progress: 0, dependsOn: ['w1d'] },
  { id: 'w2b', series: 'wave2', label: 'Move the booking system', start: '2027-02-01', end: '2027-05-14', progress: 0, dependsOn: ['w1d'] },
  { id: 'w2c', series: 'wave2', label: 'Wave 2 go-live', start: '2027-06-07', milestone: true, dependsOn: ['w2a', 'w2b'] },
  { id: 'd1', series: 'retire', label: 'Retire on-premises hosting', start: '2027-07-05', end: '2027-09-24', progress: 0, dependsOn: ['w2c'] },
  { id: 'd2', series: 'retire', label: 'Close the migration program', start: '2027-09-30', milestone: true, dependsOn: ['d1'] },
];
const WAVE1 = TASKS.filter((t) => t.series === 'wave1').map(({ series: _series, ...t }) => t);

const LANES = [
  { key: 'security', label: 'Security' },
  { key: 'network', label: 'Networking' },
  { key: 'data', label: 'Data platform' },
  { key: 'identity', label: 'Identity and access' },
  { key: 'onboarding', label: 'Team onboarding' },
];
const ROADMAP = [
  { id: 'scan', series: 'security', label: 'Vulnerability scanning for all teams', start: '2026-07-01', end: '2026-09-30', status: 'done' },
  { id: 'images', series: 'security', label: 'Container image compliance', start: '2026-10-01', end: '2027-03-31', status: 'in-progress' },
  { id: 'binauth', series: 'security', label: 'Block unsigned images', start: '2027-04-01', end: '2027-09-30', status: 'planned' },
  { id: 'vpn', series: 'network', label: 'Hub VPN capacity upgrade', start: '2026-07-01', end: '2026-12-31', status: 'in-progress' },
  { id: 'private', series: 'network', label: 'Private link to on-premises systems', start: '2027-01-01', end: '2027-06-30', status: 'planned' },
  { id: 'export', series: 'data', label: 'Billing export to analytics', start: '2026-07-01', end: '2026-09-30', status: 'done' },
  { id: 'lake', series: 'data', label: 'Team data lake template', start: '2026-10-01', end: '2027-06-30', status: 'in-progress' },
  { id: 'share', series: 'data', label: 'Sharing data between teams', start: '2027-07-01', end: '2027-12-31', status: 'planned' },
  { id: 'sso', series: 'identity', label: 'Single sign-on for every team', start: '2026-07-01', end: '2026-12-31', status: 'in-progress' },
  { id: 'reviews', series: 'identity', label: 'Group-based access reviews', start: '2027-01-01', end: '2027-06-30', status: 'planned' },
  { id: 'storefront', series: 'onboarding', label: 'Storefront workloads', start: '2026-07-01', end: '2027-03-31', status: 'in-progress' },
  { id: 'records', series: 'onboarding', label: 'Records team workloads', start: '2027-01-01', end: '2027-09-30', status: 'planned' },
  { id: 'booking', series: 'onboarding', label: 'Booking workloads', start: '2027-04-01', end: '2027-12-31', status: 'planned' },
];

export const samples: readonly Sample[] = [
  {
    name: 'Migration plan with 5 phases',
    tag: 'cf-gantt-chart',
    settings: {
      label: 'Workload migration plan, 2026 to 2027',
      today: '2026-10-31',
      series: PHASES,
      data: TASKS,
      summary:
        'Wave 1 is on schedule: the storefront portal is 85% complete and the Wave 1 go-live is December 7, 2026. Wave 2 starts January 11, 2027.',
    },
    html: '',
  },
  {
    name: 'Lanes by quarter, a roadmap with a status on each bar',
    tag: 'cf-gantt-chart',
    settings: {
      label: 'Platform roadmap, Q3 2026 to Q4 2027',
      layout: 'lanes',
      today: '2026-10-31',
      series: LANES,
      data: ROADMAP,
      summary: 'The roadmap has 5 lanes and 13 initiatives. 2 are done, 5 are in progress, and 6 are planned.',
    },
    html: '',
  },
  {
    name: 'One phase, no groups',
    tag: 'cf-gantt-chart',
    settings: {
      label: 'Wave 1 tasks',
      today: '2026-10-31',
      data: WAVE1,
      summary: 'The invoices database move is done. The storefront portal is 85% complete.',
    },
    html: '',
  },
];
