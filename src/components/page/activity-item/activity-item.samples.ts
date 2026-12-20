import type { Sample } from '../../../../spec-support/sample.ts';

// An entry draws nothing alone: the panel that holds it draws it, so each sample is a panel with its entries.
const panel = (entries: string): string => `<cf-detail-panel heading="Activity history">${entries}</cf-detail-panel>`;

export const samples: readonly Sample[] = [
  { name: 'One entry with a date', html: panel('<cf-activity-item time="October 30, 2026">Dana Ortiz submitted the request.</cf-activity-item>') },
  {
    name: 'Entries with a time of day, newest first',
    html: panel(
      '<cf-activity-item time="9:42 a.m.">The records team assigned a reviewer.</cf-activity-item><cf-activity-item time="9:15 a.m.">Dana Ortiz submitted the request.</cf-activity-item>',
    ),
  },
  {
    name: 'Entry with a link',
    html: panel('<cf-activity-item time="Yesterday">A reviewer returned the request. <a href="#request">Open the request</a></cf-activity-item>'),
  },
];
