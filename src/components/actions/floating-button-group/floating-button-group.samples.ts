import type { Sample } from '../../../../spec-support/sample.ts';

const ADD = [
  '<cf-button variant="secondary" icon-start="folder" label="Add a folder"></cf-button>',
  '<cf-button variant="secondary" icon-start="upload" label="Upload a document"></cf-button>',
  '<cf-button variant="secondary" icon-start="edit" label="Write a note"></cf-button>',
].join('');

export const samples: readonly Sample[] = [
  {
    name: 'One button that shows three more, open',
    tag: 'cf-floating-button-group',
    settings: { label: 'Add to the project', collapsible: true, open: true },
    html: ADD,
  },
  {
    name: 'One button in the bottom corner of the window',
    tag: 'cf-floating-button-group',
    settings: { label: 'Messages' },
    html: '<cf-button size="lg" icon-start="edit" label="Write a message"></cf-button>',
  },
  {
    name: 'Joined buttons in the top corner of a map',
    html: `<div style="block-size: 14rem; background: var(--cf-color-background-surface-sunken)">
  <cf-floating-button-group anchor="parent" placement="top-end" label="Size of the map">
    <cf-button-group label="Size of the map" orientation="vertical">
      <cf-button variant="secondary" show="icon" icon-start="plus" label="Zoom in"></cf-button>
      <cf-button variant="secondary" show="icon" icon-start="minus" label="Zoom out"></cf-button>
    </cf-button-group>
  </cf-floating-button-group>
</div>`,
  },
];
