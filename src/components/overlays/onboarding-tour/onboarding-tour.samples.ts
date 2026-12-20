import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

// The part of a page that the tour explains. Each sample has its own names for the four parts, so that a step points at the parts of its own sample.
const page = (id: string): string =>
  '<div style="display: grid; gap: var(--cf-space-400); justify-items: start; align-content: start; min-block-size: 30rem">' +
  `<div id="tour-${id}-search"><cf-search-input label="Search projects"></cf-search-input></div>` +
  `<div id="tour-${id}-budget"><cf-number-input label="Budget alert, in dollars" prefix-text="$" width="10" value="50,000"></cf-number-input></div>` +
  `<div id="tour-${id}-findings"><cf-stat-block label="Open findings" value="24"></cf-stat-block></div>` +
  `<div id="tour-${id}-export"><cf-button variant="secondary">Export the findings</cf-button></div>` +
  '</div><cf-onboarding-tour data-inner="tour"></cf-onboarding-tour>';

const steps = (id: string): SampleValue => [
  {
    target: `#tour-${id}-search`,
    placement: 'end',
    heading: 'Search projects',
    body: 'Type a project name or ID to find a project in your team. Results update as you type.',
  },
  {
    target: `#tour-${id}-budget`,
    placement: 'end',
    heading: 'Budget alerts',
    body: 'Set the amount that emails the project owners. Alerts apply from the next billing day.',
  },
  { target: `#tour-${id}-findings`, placement: 'end', heading: 'Open findings', body: 'This figure counts the security findings that need action.' },
  {
    target: `#tour-${id}-export`,
    placement: 'end',
    heading: 'Export a report',
    body: 'Download the October findings as a CSV file for your records.',
  },
];

export const samples: readonly Sample[] = [
  { name: 'First step, beside the search field', html: page('first'), inner: { tour: { open: true, steps: steps('first'), index: 0 } } },
  { name: 'Second step, beside the budget field', html: page('second'), inner: { tour: { open: true, steps: steps('second'), index: 1 } } },
  { name: 'Last step, beside the export button', html: page('last'), inner: { tour: { open: true, steps: steps('last'), index: 3 } } },
];
