import type { Sample } from '../../../../spec-support/sample.ts';

const PROJECTS = [
  { key: 'storefront', label: 'Storefront portal' },
  { key: 'records', label: 'Records archive' },
  { key: 'billing', label: 'Billing' },
  { key: 'orders', label: 'Online orders' },
  { key: 'booking', label: 'Booking system' },
  { key: 'analytics', label: 'Analytics' },
];
const CONTROLS = [
  { key: 'mfa', label: 'Multi-factor sign-in', pattern: 'mmmmmm' },
  {
    key: 'encrypt',
    label: 'Encryption at rest',
    pattern: 'mmmmmp',
    notes: { analytics: 'One archive bucket still uses a provider-managed key.' } as Record<string, string>,
  },
  {
    key: 'logging',
    label: 'Audit logging enabled',
    pattern: 'mmmpmm',
    notes: { orders: 'Data access logs are off for 2 storage buckets.' } as Record<string, string>,
  },
  {
    key: 'scan',
    label: 'Vulnerability scanning',
    pattern: 'mpmpmm',
    notes: { records: 'Container scans cover 3 of 5 services.' } as Record<string, string>,
  },
  {
    key: 'backup',
    label: 'Backups tested in 2026',
    pattern: 'pmuumn',
    notes: { storefront: 'No restore test has been recorded in 2026.', billing: 'No restore test has been recorded in 2026.' } as Record<
      string,
      string
    >,
  },
  { key: 'network', label: 'Network segmentation', pattern: 'mmmmpm' },
  { key: 'private', label: 'Private service access', pattern: 'mmnmmn' },
  { key: 'classify', label: 'Data classification', pattern: 'mpmupm' },
];
const CODE: Record<string, string> = { m: 'met', p: 'partial', u: 'unmet', n: 'na' };
const cells = (controls: typeof CONTROLS, projects: typeof PROJECTS) =>
  controls.flatMap((c) =>
    projects.map((p) => ({
      row: c.key,
      column: p.key,
      status: CODE[c.pattern.charAt(PROJECTS.findIndex((x) => x.key === p.key))] ?? '',
      note: (c as { notes?: Record<string, string> }).notes?.[p.key] ?? '',
    })),
  );
const lines = (list: ReadonlyArray<{ key: string; label: string }>) => list.map(({ key, label }) => ({ key, label }));

export const samples: readonly Sample[] = [
  {
    name: 'Eight controls, six projects',
    tag: 'cf-matrix-grid',
    settings: {
      label: 'Compliance controls by project, October 2026',
      rowLabel: 'Control',
      rows: lines(CONTROLS),
      columns: PROJECTS,
      data: cells(CONTROLS, PROJECTS),
      summary: 'Multi-factor sign-in is in place everywhere. Backups are the weakest control: 2 projects have not implemented them.',
    },
    html: '',
  },
  {
    name: 'Four controls, four projects',
    tag: 'cf-matrix-grid',
    settings: {
      label: 'Compliance controls by project, October 2026',
      rowLabel: 'Control',
      rows: lines(CONTROLS.slice(0, 4)),
      columns: PROJECTS.slice(0, 4),
      data: cells(CONTROLS.slice(0, 4), PROJECTS.slice(0, 4)),
      summary: 'Three of the 16 cells are partly implemented.',
    },
    html: '',
  },
  {
    name: 'Custom statuses',
    tag: 'cf-matrix-grid',
    settings: {
      label: 'Release readiness by service',
      rowLabel: 'Check',
      statuses: [
        { key: 'pass', label: 'Passed', short: 'Pass', tone: 'good', shape: 'circle' },
        { key: 'warn', label: 'Passed with warnings', short: 'Warn', tone: 'caution', shape: 'triangle' },
        { key: 'fail', label: 'Failed', short: 'Fail', tone: 'bad', shape: 'square' },
        { key: 'skip', label: 'Skipped', short: 'Skip', tone: 'neutral', shape: 'dash' },
      ],
      rows: [
        { key: 'unit', label: 'Unit tests' },
        { key: 'contract', label: 'Contract tests' },
        { key: 'load', label: 'Load test' },
        { key: 'scan', label: 'Security scan' },
      ],
      columns: [
        { key: 'api', label: 'API' },
        { key: 'web', label: 'Web' },
        { key: 'worker', label: 'Worker' },
      ],
      data: [
        { row: 'unit', column: 'api', status: 'pass', note: '' },
        { row: 'unit', column: 'web', status: 'pass', note: '' },
        { row: 'unit', column: 'worker', status: 'pass', note: '' },
        { row: 'contract', column: 'api', status: 'pass', note: '' },
        { row: 'contract', column: 'web', status: 'warn', note: '2 contracts are pending review.' },
        { row: 'contract', column: 'worker', status: 'pass', note: '' },
        { row: 'load', column: 'api', status: 'fail', note: 'Latency is above the limit at 800 requests per second.' },
        { row: 'load', column: 'web', status: 'skip', note: '' },
        { row: 'load', column: 'worker', status: 'skip', note: '' },
        { row: 'scan', column: 'api', status: 'pass', note: '' },
        { row: 'scan', column: 'web', status: 'pass', note: '' },
        { row: 'scan', column: 'worker', status: 'warn', note: 'One medium finding is open.' },
      ],
      summary: 'The API fails its load test. The web service and the worker skip it.',
    },
    html: '',
  },
];
