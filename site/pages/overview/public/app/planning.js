// The plan for the holiday season: the work, the approvals and the route that a parcel takes.
import { TODAY } from './data.js';
import { chartCard, el, grid, pill } from './dom.js';
import { say } from './shell.js';

const TASKS = [
  ['s1', 'staff', 'Hire 900 sorters', '2026-09-14', '2026-10-30', 100],
  ['s2', 'staff', 'Train the new sorters', '2026-10-19', '2026-11-27', 70, ['s1']],
  ['f1', 'fleet', 'Rent 400 vans', '2026-10-05', '2026-11-06', 100],
  ['f2', 'fleet', 'Fit scanners in the vans', '2026-11-02', '2026-11-30', 55, ['f1']],
  ['h1', 'hubs', 'Second line in Chicago', '2026-09-21', '2026-11-20', 100],
  ['h2', 'hubs', 'Night shift in Denver', '2026-11-09', '2026-12-04', 30, ['s2']],
  ['p1', 'peak', 'Holiday peak', '2026-12-01', '2026-12-24', 0, ['h2', 'f2']],
];

const plan = () =>
  chartCard(
    {
      eyebrow: 'September to December',
      heading: 'Plan for the holiday season',
      takeaway: 'The night shift in Denver decides whether the peak starts on time.',
    },
    el('cf-gantt-chart', {
      label: 'Plan for the holiday season 2026',
      today: TODAY,
      dependencies: true,
      phases: [
        { key: 'staff', label: 'Staff' },
        { key: 'fleet', label: 'Fleet' },
        { key: 'hubs', label: 'Hubs' },
        { key: 'peak', label: 'Peak' },
      ],
      tasks: TASKS.map(([id, phase, label, start, end, progress, dependsOn]) => ({
        id,
        phase,
        label,
        start,
        end,
        progress,
        ...(dependsOn ? { dependsOn } : {}),
      })),
    }),
  );

const REQUESTS = [
  ['Night shift in Denver', 'Maria Santos', '$84,000', 'Six weeks, 60 people'],
  ['30 more vans in Chicago', 'James Whitaker', '$41,500', 'Until December 31'],
  ['Weekend sorting in Dallas', 'Omar Haddad', '$22,800', 'Four weekends'],
];

const request = ([title, owner, cost, detail]) => {
  const state = el('span', {}, pill('Waiting for you', 'warning'));
  const buttons = el('div', { class: 'cf-cluster' });
  const decide = (word, tone) => (state.replaceChildren(pill(word, tone)), buttons.remove(), say(`${title}: ${word.toLowerCase()}. ${owner} knows.`));
  buttons.append(
    el('cf-button', { size: 'sm', iconStart: 'check', on: { click: () => decide('Approved', 'success') } }, 'Approve'),
    el('cf-button', { size: 'sm', variant: 'tertiary', on: { click: () => decide('Sent back', 'info') } }, 'Send back'),
  );
  return el(
    'div',
    { class: 'app-request' },
    el('cf-avatar', { name: owner }),
    el('div', { class: 'app-request__text' }, el('strong', {}, title), el('span', {}, `${owner}, ${cost}. ${detail}.`)),
    state,
    buttons,
  );
};

const approvals = () =>
  el('cf-card', { heading: 'Waiting for your decision', headingLevel: 2 }, el('div', { class: 'app-requests' }, ...REQUESTS.map(request)));

const tasks = () =>
  el(
    'cf-card',
    { heading: 'Before December 1', headingLevel: 2 },
    el('cf-table', {
      caption: 'This week',
      stacked: true,
      columns: [{ label: 'Task' }, { label: 'Status' }],
      rows: [
        [
          { text: 'Sign the van contract', href: '#planning' },
          { text: 'Completed', tone: 'success' },
        ],
        [
          { text: 'Check the snow plan for Denver', href: '#planning' },
          { text: 'In progress', tone: 'info' },
        ],
        [
          { text: 'Tell customers the last order dates', href: '#planning' },
          { text: 'Not started', tone: 'neutral' },
        ],
      ],
      on: {
        click: (event) => {
          if (event.composedPath().some(({ localName }) => localName === 'a')) {
            event.preventDefault();
            say('A real app opens the task here.', { variant: 'info' });
          }
        },
      },
    }),
  );

const calendar = () =>
  el(
    'cf-card',
    { heading: 'Calendar', headingLevel: 2 },
    el('cf-calendar', { value: '2026-12-01', today: TODAY, view: '2026-12-01', on: { 'cf-select': () => undefined } }),
  );

export const planning = () => [
  el('cf-page-header', { heading: 'Planning', lead: 'The holiday peak starts in 11 days. Three requests wait for you.' }),
  plan(),
  approvals(),
  grid('halves', tasks(), calendar()),
];
