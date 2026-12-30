import type { Example } from '../../spec-support/sample.ts';

const COLUMNS = [{ label: 'Task' }, { label: 'Note' }, { label: 'Status' }];
const done = { text: 'Completed', tone: 'success' };

export const example: Example = {
  title: 'Task list',
  group: 'Forms',
  description:
    'The tasks of one piece of work that a reader may do in any order and over several days, with the state of each and what is left before it can be submitted. A sentence and a `progress-bar` give the count. Each group of tasks is a `table`: a link to the task, a note, and a `tag` with the state. A task that waits on others has no link, and its note says what to complete first. A `callout` at the end holds the button, which the page enables when every task is complete.',
  samples: [
    {
      name: 'Some tasks wait on others',
      html: `<div class="cf-container cf-container--flush"><div class="cf-stack cf-stack--loose">
  <cf-progress-bar label="You have completed 1 of 4 tasks" value="1" max="4" value-text="1 of 4"></cf-progress-bar>
  <cf-table data-inner="prepare" caption="1. Prepare the request" stacked></cf-table>
  <cf-table data-inner="set-up" caption="2. Set up the project" stacked></cf-table>
  <cf-callout variant="neutral" heading="Submit the request">
    <p>Complete all 4 tasks to submit the request. 3 tasks remain.</p>
    <cf-button slot="actions" disabled>Submit request</cf-button>
  </cf-callout>
</div></div>`,
      inner: {
        prepare: {
          columns: COLUMNS,
          rows: [
            [{ text: 'Name the project owner', href: '#owner' }, '', done],
            [
              { text: 'Add the cost center', href: '#cost-center' },
              'Ask the Finance team if you do not know it.',
              { text: 'In progress', tone: 'info' },
            ],
          ],
        },
        'set-up': {
          columns: COLUMNS,
          rows: [
            [{ text: 'Choose the network', href: '#network' }, '', { text: 'Not started', tone: 'neutral' }],
            ['Add team access', 'Complete the owner and the cost center first.', 'Cannot start yet'],
          ],
        },
      },
    },
    {
      name: 'Every task is complete',
      html: `<div class="cf-container cf-container--flush"><div class="cf-stack cf-stack--loose">
  <cf-progress-bar label="You have completed 3 of 3 tasks" value="3" max="3" value-text="3 of 3" variant="success"></cf-progress-bar>
  <cf-table data-inner="all-done" caption="Prepare the request" stacked></cf-table>
  <cf-callout variant="success" heading="Submit the request">
    <p>All 3 tasks are complete.</p>
    <cf-button slot="actions">Submit request</cf-button>
  </cf-callout>
</div></div>`,
      inner: {
        'all-done': {
          columns: COLUMNS,
          rows: [
            [{ text: 'Name the project owner', href: '#owner-2' }, '', done],
            [{ text: 'Add the cost center', href: '#cost-center-2' }, '', done],
            [{ text: 'Choose the network', href: '#network-2' }, '', done],
          ],
        },
      },
    },
  ],
};
