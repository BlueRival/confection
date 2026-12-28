import type { Sample } from '../../../../spec-support/sample.ts';

const icon = (name: string, label: string, settings = ''): string =>
  `<cf-button variant="tertiary" show="icon" icon-start="${name}" label="${label}" ${settings}></cf-button>`;
const button = (name: string, text: string, variant = 'secondary'): string =>
  `<cf-button variant="${variant}" icon-start="${name}">${text}</cf-button>`;
const views = `<cf-button-group label="View" selection="single" value="list"><cf-button value="list">List</cf-button><cf-button value="board">Board</cf-button></cf-button-group>`;

export const samples: readonly Sample[] = [
  {
    name: 'Groups of buttons with lines between them',
    tag: 'cf-toolbar',
    settings: { label: 'Report' },
    html: [
      button('edit', 'Edit'),
      button('copy', 'Copy'),
      '<hr>',
      button('download', 'Download'),
      button('mail', 'Email'),
      '<hr>',
      button('trash', 'Delete', 'destructive'),
    ].join(''),
  },
  {
    name: 'A search field, a choice of view, and buttons',
    tag: 'cf-toolbar',
    settings: { label: 'Orders' },
    html: `<cf-search-input label="Search orders" hide-label></cf-search-input>${views}<hr>${button('download', 'Download')}${button('plus', 'New order')}`,
  },
  {
    name: 'Down the side of a picture',
    tag: 'cf-toolbar',
    settings: { label: 'Picture', orientation: 'vertical' },
    html: [
      icon('edit', 'Draw', 'toggle pressed'),
      icon('zoom-in', 'Zoom', 'toggle'),
      '<hr>',
      icon('copy', 'Copy'),
      icon('download', 'Download'),
    ].join(''),
  },
];
