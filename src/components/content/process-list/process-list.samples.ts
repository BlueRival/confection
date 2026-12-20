import type { Sample } from '../../../../spec-support/sample.ts';

const step = (heading: string, detail: string): string => `<cf-process-list-step heading="${heading}">${detail}</cf-process-list-step>`;
const STEPS = [
  step('Request access', 'Send the form to the Records team.'),
  step('Review', 'The team replies within two days.'),
  step('Start work', 'You receive a project and a budget.'),
].join('');

export const samples: readonly Sample[] = [
  { name: 'Steps with detail', tag: 'cf-process-list', html: STEPS },
  { name: 'Current step', tag: 'cf-process-list', settings: { current: 2 }, html: STEPS },
  {
    name: 'Compact, steps as a setting',
    tag: 'cf-process-list',
    settings: {
      compact: true,
      steps: [{ heading: 'Plan', detail: 'Agree the scope.' }, { heading: 'Apply' }, { heading: 'Verify', detail: 'Check the results.' }],
    },
    html: '',
  },
];
