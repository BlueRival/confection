import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Commands of a document editor',
    tag: 'cf-menubar',
    html: '',
    settings: {
      label: 'Document',
      items: [
        {
          label: 'File',
          children: [
            { label: 'New document', value: 'new' },
            {
              label: 'Export as',
              children: [
                { label: 'PDF', value: 'pdf' },
                { label: 'Word', value: 'word' },
                { label: 'Plain text', value: 'text' },
              ],
            },
            { label: 'Delete document', value: 'delete', warning: true, divider: true },
          ],
        },
        {
          label: 'Edit',
          children: [
            { label: 'Undo', value: 'undo', shortcut: 'Ctrl+Z' },
            { label: 'Redo', value: 'redo', disabled: true },
            { label: 'Find and replace', value: 'find', divider: true },
          ],
        },
        {
          label: 'View',
          children: [
            {
              label: 'Zoom',
              children: [
                { label: '100%', value: '100' },
                { label: '150%', value: '150' },
              ],
            },
            { label: 'Full screen', value: 'full' },
            { label: 'Ruler', value: 'ruler', type: 'checkbox', checked: true, heading: 'Show', divider: true },
          ],
        },
        {
          label: 'Help',
          children: [
            { label: 'Keyboard shortcuts', value: 'keys' },
            { label: 'User guide', href: '#guide' },
          ],
        },
      ],
    },
  },
  {
    name: 'Commands with icons',
    tag: 'cf-menubar',
    html: '',
    settings: {
      label: 'Record',
      items: [
        {
          label: 'Record',
          children: [
            { label: 'Edit', value: 'edit', icon: 'edit' },
            { label: 'Duplicate', value: 'copy', icon: 'copy' },
            { label: 'Delete', value: 'delete', icon: 'trash', warning: true, divider: true },
          ],
        },
        { label: 'Export', children: [{ label: 'Download', value: 'download', icon: 'download' }] },
      ],
    },
  },
  {
    name: 'One menu',
    tag: 'cf-menubar',
    html: '',
    settings: {
      label: 'Report',
      items: [
        {
          label: 'Report',
          children: [
            { label: 'Print', value: 'print' },
            { label: 'Schedule', value: 'schedule', disabled: true },
          ],
        },
      ],
    },
  },
];
