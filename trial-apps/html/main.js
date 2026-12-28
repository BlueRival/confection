import { loadConfection } from './packages/design-system/html/confection.js';
import { defineCallout } from './packages/design-system/html/index.js';

const NAVIGATION = [
  { href: '#overview', label: 'Overview', current: true },
  { href: '#projects', label: 'Projects' },
  { href: '#reports', label: 'Reports' },
];

const SPEND = [
  { label: 'Records team', value: 58280 },
  { label: 'Storefront', value: 43490 },
  { label: 'Billing', value: 73910 },
  { label: 'Support', value: 29890 },
  { label: 'Platform', value: 24010 },
];
const BUDGET = [{ value: 60000, label: 'Monthly budget' }];

const COLUMNS = [
  { key: 'name', label: 'Project', sortable: true },
  { key: 'owner', label: 'Owner', sortable: true },
  { key: 'cost', label: 'Monthly cost', numeric: true, align: 'end' },
];
const PROJECTS = [
  { id: 'p1', name: 'storefront-prod', owner: 'Storefront', cost: '$32,480' },
  { id: 'p2', name: 'records-archive', owner: 'Records team', cost: '$21,920' },
  { id: 'p3', name: 'billing-export', owner: 'Billing', cost: '$48,340' },
  { id: 'p4', name: 'support-desk', owner: 'Support', cost: '$12,115' },
];

const TEAMS = [
  { value: 'records', label: 'Records team' },
  { value: 'billing', label: 'Billing' },
  { value: 'support', label: 'Support' },
];

const find = (selector) => document.querySelector(selector);
const dialog = find('cf-modal-dialog');
const saved = find('#saved');
const form = find('form');

find('cf-primary-navigation').items = NAVIGATION;
Object.assign(find('cf-bar-chart'), { data: SPEND, references: BUDGET });
Object.assign(find('cf-data-table'), { columns: COLUMNS, rows: PROJECTS });
find('cf-select').options = TEAMS;
defineCallout('alert-saved', { color: 'success', icon: 'bell', heading: 'Alert saved' });
loadConfection();

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = new FormData(form);
  const callout = document.createElement('cf-callout');
  callout.variant = 'alert-saved';
  const name = fields.get('name');
  callout.textContent = `${typeof name === 'string' ? name : ''} watches ${TEAMS.find(({ value }) => value === fields.get('team'))?.label}. Email is ${fields.has('email') ? 'on' : 'off'}.`;
  saved.replaceChildren(callout);
});
find('#ask').addEventListener('click', () => {
  dialog.open = true;
});
find('#cancel').addEventListener('click', () => {
  dialog.open = false;
});
dialog.addEventListener('cf-close', () => {
  dialog.open = false;
});
find('#remove').addEventListener('click', () => {
  saved.replaceChildren();
  dialog.open = false;
});
