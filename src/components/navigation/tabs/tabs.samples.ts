import type { Sample } from '../../../../spec-support/sample.ts';

const panel = (label: string, text: string, settings = '') => `<bx-tabs-panel label="${label}"${settings}>${text}</bx-tabs-panel>`;

export const samples: readonly Sample[] = [
  { name: 'Default tabs', tag: 'bx-tabs', settings: { label: 'Project sections' }, html: [panel('Overview', 'A summary of the project.'), panel('Activity', 'Recent changes by the team.'), panel('Files', 'Documents and exports.')].join('') },
  { name: 'Contained tabs with a count and a tab that is not available', tag: 'bx-tabs', settings: { variant: 'contained' }, html: [panel('Inbox', 'Twelve new messages.', ' badge="12"'), panel('Sent', 'Messages you sent.'), panel('Archive', 'Nothing here.', ' disabled')].join('') },
  { name: 'Second tab selected', tag: 'bx-tabs', settings: { selected: 1, label: 'Settings' }, html: [panel('General', 'Name and language.'), panel('Notifications', 'Email and alerts.'), panel('Security', 'Password and sign in.'), panel('Billing', 'Plan and invoices.')].join('') },
];
