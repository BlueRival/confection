import type { Sample } from '../../../../spec-support/sample.ts';

const items = [
  { value: 'name', label: 'Name' },
  { value: 'email', label: 'Email address' },
  { value: 'phone', label: 'Phone number' },
  { value: 'city', label: 'City' },
  { value: 'joined', label: 'Date joined' },
  { value: 'visit', label: 'Last visit' },
  { value: 'plan', label: 'Plan' },
  { value: 'notes', label: 'Notes from the last conversation with the customer' },
];

export const samples: readonly Sample[] = [
  {
    name: 'Columns of a table, with one that stays',
    tag: 'cf-transfer-list',
    settings: {
      label: 'Columns to show',
      hint: 'Columns show in the order you add them.',
      chosenLabel: 'Shown',
      value: ['name', 'email'],
      items: items.map((item) => ({ ...item, disabled: item.value === 'name' })),
    },
    html: '',
  },
  {
    name: 'Nothing chosen, with an error',
    tag: 'cf-transfer-list',
    settings: {
      label: 'People in the group',
      required: true,
      error: 'Add at least one person',
      items: [
        { value: 'a', label: 'Ana Silva' },
        { value: 'b', label: 'Ben Okoro' },
        { value: 'c', label: 'Chen Wei' },
      ],
    },
    html: '',
  },
  {
    name: 'Disabled',
    tag: 'cf-transfer-list',
    settings: {
      label: 'Regions',
      disabled: true,
      value: ['n'],
      items: [
        { value: 'n', label: 'North' },
        { value: 's', label: 'South' },
      ],
    },
    html: '',
  },
];
