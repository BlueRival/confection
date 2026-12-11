import type { Sample } from '../../../../spec-support/sample.ts';

const svg = (points: string): string => `<svg viewBox="0 0 300 80" width="300" height="80" role="img" aria-label="Trend"><polyline points="${points}" fill="none" stroke="currentColor" stroke-width="2"></polyline></svg>`;

export const samples: readonly Sample[] = [
  { name: 'Full card', tag: 'bx-chart-card', settings: { eyebrow: 'October 2026', heading: 'Daily cloud spend by team', takeaway: 'Records team spend grew fastest and no team passed the $2,600 daily budget.', asOf: 'October 30, 2026, 6:00 a.m. UTC', source: 'Cloud Billing' }, html: svg('0,60 50,52 100,55 150,40 200,35 250,22 300,15') },
  { name: 'Without an eyebrow, level 2', tag: 'bx-chart-card', settings: { heading: 'Open security findings by severity', level: 2, takeaway: '3 critical findings need a fix by November 6, 2026.', asOf: 'October 30, 2026, 6:00 a.m. UTC', source: 'Security scanner' }, html: svg('0,70 75,50 150,30 225,20 300,10') },
  { name: 'Heading only', tag: 'bx-chart-card', settings: { eyebrow: 'Last 14 days', heading: 'Signed-in sessions' }, html: svg('0,40 60,20 120,45 180,25 240,60 300,50') },
];
