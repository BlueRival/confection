import type { Sample } from '../../../../spec-support/sample.ts';

const items = [
  { label: 'Add a folder', value: 'folder', icon: 'folder' },
  { label: 'Upload a document', value: 'upload', icon: 'upload' },
  { label: 'Write a note', value: 'note', icon: 'edit' },
];

export const samples: readonly Sample[] = [
  { name: 'Closed', tag: 'cf-speed-dial', settings: { label: 'Add to the project', items }, html: '' },
  { name: 'Open', tag: 'cf-speed-dial', settings: { label: 'Add to the project', items, open: true }, html: '' },
  {
    name: 'Another icon, with a link and an action that is not available',
    tag: 'cf-speed-dial',
    html: '',
    settings: {
      icon: 'share',
      label: 'Share the report',
      items: [
        { label: 'Copy the link', value: 'copy', icon: 'link' },
        { label: 'Print', value: 'print', icon: 'printer', disabled: true },
        { label: 'Download', href: '#download', icon: 'download' },
      ],
    },
  },
];
