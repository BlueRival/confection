import type { Sample } from '../../../../spec-support/sample.ts';

const field = (label: string, value: string): string => `<cf-text-input label="${label}" value="${value}"></cf-text-input>`;
const ADDRESS = `<div class="cf-stack">${field('Street', '14 Harbor Street')}${field('City', 'Portland')}<cf-button>Save the address</cf-button></div>`;

export const samples: readonly Sample[] = [
  {
    name: 'A form that is saved',
    tag: 'cf-loading-overlay',
    settings: { loading: true, label: 'Saving the address' },
    html: ADDRESS,
  },
  {
    name: 'The same form when nothing loads',
    tag: 'cf-loading-overlay',
    settings: { loadedLabel: 'The address is saved', delay: 500 },
    html: ADDRESS,
  },
  {
    name: 'A region that has no content yet',
    tag: 'cf-loading-overlay',
    settings: { loading: true, label: 'Loading the orders' },
    html: '',
  },
];
