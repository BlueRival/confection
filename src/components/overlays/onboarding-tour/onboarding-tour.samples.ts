import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const STEPS: SampleValue = [
  { heading: 'Search projects', body: 'Type a project name or ID to find a project in your team. Results update as you type.' },
  { heading: 'Budget alerts', body: 'Set the amount that emails the project owners. Alerts apply from the next billing day.' },
  { heading: 'Open findings', body: 'This card counts the security findings that need action. Choose it to see each finding.' },
  { heading: 'Export a report', body: 'Download the October findings as a CSV file for your records.' },
];

export const samples: readonly Sample[] = [
  { name: 'First step', tag: 'bx-onboarding-tour', settings: { open: true, steps: STEPS, index: 0 }, html: '' },
  { name: 'Second step', tag: 'bx-onboarding-tour', settings: { open: true, steps: STEPS, index: 1 }, html: '' },
  { name: 'Last step', tag: 'bx-onboarding-tour', settings: { open: true, steps: STEPS, index: 3 }, html: '' },
];
