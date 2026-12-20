import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const SECTIONS: SampleValue = [
  {
    heading: 'Prepare the request',
    tasks: [
      { id: 'owner', name: 'Name the project owner', status: 'Completed' },
      { id: 'cost', name: 'Add the cost center', hint: 'Ask the Finance team if you do not know it.', status: 'In progress' },
    ],
  },
  {
    heading: 'Set up the project',
    tasks: [
      { id: 'network', name: 'Choose the network', status: 'Not started' },
      {
        id: 'access',
        name: 'Add team access',
        status: 'Not started',
        needs: ['owner', 'cost'],
        needsText: 'Complete the owner and the cost center first.',
      },
    ],
  },
];

const DONE: SampleValue = [
  {
    heading: 'Prepare the request',
    tasks: [
      { id: 'owner', name: 'Name the project owner', status: 'Completed' },
      { id: 'cost', name: 'Add the cost center', status: 'Completed' },
    ],
  },
  { heading: 'Set up the project', tasks: [{ id: 'network', name: 'Choose the network', status: 'Completed' }] },
];

export const samples: readonly Sample[] = [
  { name: 'Some tasks waiting on others', tag: 'cf-task-list', settings: { sections: SECTIONS }, html: '' },
  {
    name: 'All complete, with a submit section',
    tag: 'cf-task-list',
    settings: { sections: DONE, submitHeading: 'Send the request', submitLabel: 'Submit request' },
    html: '',
  },
  {
    name: 'Not complete, with a submit section',
    tag: 'cf-task-list',
    settings: { sections: SECTIONS, headingLevel: 3, submitHeading: 'Send the request', submitLabel: 'Submit request' },
    html: '',
  },
];
