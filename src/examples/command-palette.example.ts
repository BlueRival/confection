import type { Example, SampleValue } from '../../spec-support/sample.ts';

const commands: SampleValue = [
  {
    group: 'Create',
    options: [
      { value: 'new-project', label: 'New project', icon: 'plus', keywords: 'add start' },
      { value: 'new-invoice', label: 'New invoice', icon: 'plus', keywords: 'add bill' },
    ],
  },
  {
    group: 'Go to',
    options: [
      { value: '#projects', label: 'Projects', icon: 'folder', hint: 'All open and closed projects' },
      { value: '#invoices', label: 'Invoices', icon: 'receipt', hint: 'Sent, paid, and overdue' },
    ],
  },
  { group: 'This page', options: [{ value: 'download', label: 'Download this page', icon: 'download', keywords: 'export save' }] },
];

const key = (name: string): string => `<kbd class="cf-keyboard-key">${name}</kbd>`;

export const example: Example = {
  title: 'Command palette',
  group: 'Navigation',
  description:
    'A window that finds a command or a page by a few typed letters and runs it, without leaving the keyboard. It is a `combobox` in a `modal-dialog`. The page opens the dialog from a button and from a shortcut such as Ctrl + K, and on `cf-open` it puts the focus in the combobox and sets its `open`. The options are the commands: `group` puts them under headings, `icon` and `hint` describe them, and `keywords` are words that find a command and are not shown. On `change` the page runs the command of the value, empties the combobox and closes the dialog, which gives the focus back to where it was. The list is drawn above the edge of the dialog, so a long list is not cut off.',
  samples: [
    {
      name: 'Open, with commands in groups',
      tag: 'cf-modal-dialog',
      settings: { open: true, heading: 'Commands' },
      html: '<cf-combobox data-inner="palette-commands" label="Search commands" placeholder="Type a command or a page" no-results-text="No commands found. Try another word." open></cf-combobox>',
      inner: { 'palette-commands': { options: commands } },
    },
    {
      name: 'The button that opens it, with its shortcut',
      html: `<div class="cf-cluster">
  <cf-button variant="secondary" icon-start="search">Search commands</cf-button>
  <span class="cf-helper-text">${key('Ctrl')} + ${key('K')}</span>
</div>`,
    },
  ],
};
