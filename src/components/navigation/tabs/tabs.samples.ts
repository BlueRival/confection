import type { Sample } from '../../../../spec-support/sample.ts';

const panel = (label: string, text: string, settings = '') => `<cf-tabs-panel label="${label}"${settings}>${text}</cf-tabs-panel>`;

export const samples: readonly Sample[] = [
  {
    name: 'Default tabs',
    tag: 'cf-tabs',
    settings: { label: 'Project sections' },
    html: [
      panel('Overview', 'A summary of the project.'),
      panel('Activity', 'Recent changes by the team.'),
      panel('Files', 'Documents and exports.'),
    ].join(''),
  },
  {
    name: 'Contained tabs with a count and a tab that is not available',
    tag: 'cf-tabs',
    settings: { variant: 'contained' },
    html: [
      panel('Inbox', 'Twelve new messages.', ' badge="12"'),
      panel('Sent', 'Messages you sent.'),
      panel('Archive', 'Nothing here.', ' disabled'),
    ].join(''),
  },
  {
    name: 'Vertical tabs with icons, second tab selected',
    tag: 'cf-tabs',
    settings: { selected: 1, label: 'Settings', orientation: 'vertical' },
    html: [
      panel('General', 'Name and language.', ' icon-start="settings"'),
      panel('Notifications', 'Email and alerts.', ' icon-start="bell" badge="3"'),
      panel('Security', 'Password and sign in.', ' icon-start="lock"'),
      panel('Billing', 'Plan and invoices.', ' icon-start="credit-card"'),
    ].join(''),
  },
];
