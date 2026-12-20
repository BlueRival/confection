import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Commands and pages of a project application',
    tag: 'cf-command-palette',
    html: '',
    settings: {
      open: true,
      hotkey: 'k',
      commands: [
        { label: 'New project', value: 'new-project', group: 'Create', icon: 'plus', keywords: 'add start' },
        { label: 'New invoice', value: 'new-invoice', group: 'Create', icon: 'plus', keywords: 'add bill' },
        { label: 'Projects', group: 'Go to', icon: 'folder', href: '#projects', description: 'All open and closed projects' },
        { label: 'Invoices', group: 'Go to', icon: 'receipt', href: '#invoices', description: 'Sent, paid, and overdue' },
        { label: 'Download this page', value: 'download', group: 'This page', icon: 'download', keywords: 'export save' },
      ],
    },
  },
  {
    name: 'One list without groups',
    tag: 'cf-command-palette',
    html: '',
    settings: {
      open: true,
      label: 'Reports',
      placeholder: 'Search reports',
      commands: [
        { label: 'Income by month', value: 'income' },
        { label: 'Open invoices', value: 'invoices' },
      ],
    },
  },
  {
    name: 'No commands',
    tag: 'cf-command-palette',
    html: '',
    settings: { open: true, noResultsText: 'No commands on this page.' },
  },
];
