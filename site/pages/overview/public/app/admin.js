// Administration: people and their roles, the rules of the alerts, the connections to other systems, and who changed what.
import { people } from './data.js';
import { cluster, el, pill } from './dom.js';
import { say } from './shell.js';

const ROLES = ['Administrator', 'Hub manager', 'Dispatcher', 'Finance', 'Read only'];
const rows = [...people];

const person = (name, { email }) =>
  el(
    'span',
    { style: 'display:flex;gap:12px;align-items:center' },
    el('cf-avatar', { name, size: 'sm', decorative: true }),
    el('span', { style: 'display:grid' }, el('strong', {}, name), el('span', {}, email)),
  );

const roleOf = (role, { id, name }) =>
  el('cf-select', {
    label: `Role of ${name}`,
    hideLabel: true,
    size: 'sm',
    value: role,
    options: ROLES.map((value) => ({ value, label: value })),
    on: {
      change: ({ target }) => {
        rows.find((row) => row.id === id).role = target.value;
        say(`${name} is now: ${target.value}.`);
      },
    },
  });

const remove = (table, { id, name }) => {
  const dialog = el('cf-confirmation-dialog', {
    heading: `Remove ${name}?`,
    message: `${name} can no longer sign in. Their work stays.`,
    confirmLabel: 'Remove',
    cancelLabel: 'Keep',
    on: {
      'cf-confirm': () => {
        const index = rows.findIndex((row) => row.id === id);
        const [gone] = rows.splice(index, 1);
        table.rows = [...rows];
        say(`${name} is removed.`, { actionLabel: 'Undo', onAction: () => (rows.splice(index, 0, gone), (table.rows = [...rows])) });
        dialog.remove();
      },
      'cf-cancel': () => dialog.remove(),
    },
  });
  document.body.append(dialog);
  requestAnimationFrame(() => (dialog.open = true));
};

const team = () => {
  const table = el('cf-data-table', { caption: 'People', hideCaption: true, sortKey: 'name', sortDirection: 'ascending', rows: [...rows] });
  table.columns = [
    { key: 'name', label: 'Name', sortable: true, render: person },
    { key: 'team', label: 'Team', sortable: true },
    { key: 'role', label: 'Role', render: roleOf },
    { key: 'active', label: 'Account', render: (active) => pill(active ? 'Active' : 'Paused', active ? 'success' : undefined) },
    { key: 'seen', label: 'Last seen' },
    {
      key: 'id',
      label: 'Actions',
      render: (_, row) =>
        el('cf-button', {
          show: 'icon',
          label: `Remove ${row.name}`,
          iconStart: 'trash',
          size: 'sm',
          variant: 'tertiary',
          on: { click: () => remove(table, row) },
        }),
    },
  ];
  return table;
};

const alerts = () =>
  el(
    'div',
    { class: 'cf-stack app-narrow' },
    el('cf-slider', { label: 'Warn when a hub is fuller than', min: 60, max: 100, step: 1, value: 90, unit: '%' }),
    el('cf-slider', { label: 'Warn when fewer parcels are on time than', min: 80, max: 99, step: 1, value: 95, unit: '%' }),
    el('cf-switch', {
      label: 'Warn about snow and storms',
      hint: 'From the weather service, for the roads that trucks use.',
      checked: true,
      showState: true,
    }),
    el('cf-switch', { label: 'Send a summary every morning', hint: 'At 7 a.m. to every hub manager.', showState: true }),
    el('cf-multiselect', {
      label: 'Who gets the warnings',
      noun: 'groups',
      options: ROLES.map((value) => ({ value, label: value })),
      values: ['Administrator', 'Hub manager'],
    }),
    cluster(el('cf-button', { on: { click: () => say('The alert rules are saved.') } }, 'Save the rules')),
  );

const SYSTEMS = [
  ['Weather service', 'Operational', 'Storms and snow on every route'],
  ['Customs', 'Operational', 'Papers for parcels from abroad'],
  ['Payroll', 'Maintenance', 'Back on Monday at 6 a.m.'],
];
const systems = () =>
  el(
    'div',
    { class: 'app-grid app-grid--thirds' },
    ...SYSTEMS.map(([heading, state, detail]) => el('cf-status-card', { heading, headingLevel: 3, state, detail })),
  );

const LOG = [
  ['Dana Ortiz', 'raised the limit for Denver from 90% to 95%', '9:36 a.m.'],
  ['Maria Santos', 'moved 42 trucks to the southern route', '9:31 a.m.'],
  ['Priya Nair', 'approved the van contract', '8:58 a.m.'],
  ['Dana Ortiz', 'paused the account of Grace Lindqvist', 'Yesterday'],
];
const log = () =>
  el(
    'cf-timeline',
    { headingLevel: 3 },
    ...LOG.map(([who, what, time]) => el('cf-timeline-event', { heading: who, time, status: 'success' }, `${who} ${what}.`)),
  );

export const admin = () => [
  el('cf-page-header', { heading: 'Administration', lead: 'People, alert rules, connected systems and the log.' }),
  el(
    'cf-tabs',
    { label: 'Administration' },
    ...[
      ['People', 'users', team()],
      ['Alert rules', 'bell', alerts()],
      ['Connected systems', 'plug', systems()],
      ['Log', 'history', log()],
    ].map(([label, iconStart, content]) => el('cf-tabs-panel', { label, iconStart }, content)),
  ),
];
