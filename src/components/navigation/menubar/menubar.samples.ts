import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Commands of a document editor',
    tag: 'cf-menubar',
    html: '',
    settings: {
      label: 'Document',
      menus: [
        {
          label: 'File',
          items: [
            { label: 'New document', value: 'new' },
            {
              label: 'Export as',
              items: [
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
          items: [
            { label: 'Undo', value: 'undo', shortcut: 'Ctrl+Z' },
            { label: 'Redo', value: 'redo', disabled: true },
            { label: 'Find and replace', value: 'find', divider: true },
          ],
        },
        {
          label: 'View',
          items: [
            {
              label: 'Zoom',
              items: [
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
          items: [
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
      menus: [
        {
          label: 'Record',
          items: [
            { label: 'Edit', value: 'edit', icon: 'edit' },
            { label: 'Duplicate', value: 'copy', icon: 'copy' },
            { label: 'Delete', value: 'delete', icon: 'trash', warning: true, divider: true },
          ],
        },
        { label: 'Export', items: [{ label: 'Download', value: 'download', icon: 'download' }] },
      ],
    },
  },
  {
    name: 'One menu',
    tag: 'cf-menubar',
    html: '',
    settings: {
      label: 'Report',
      menus: [
        {
          label: 'Report',
          items: [
            { label: 'Print', value: 'print' },
            { label: 'Schedule', value: 'schedule', disabled: true },
          ],
        },
      ],
    },
  },
];
