import type { Sample } from '../../../../spec-support/sample.ts';

const button = (settings: string, text: string): string => `<bx-button variant="secondary" ${settings}>${text}</bx-button>`;

export const samples: readonly Sample[] = [
  {
    name: 'Attached actions on one report',
    tag: 'bx-button-group',
    settings: { label: 'Share the October cost report' },
    html: [button('icon-start="download"', 'Download'), button('icon-start="copy"', 'Copy link'), button('icon-start="mail"', 'Email report')].join(''),
  },
  { name: 'Spaced actions of a form', tag: 'bx-button-group', settings: { label: 'Submit the request', variant: 'spaced' }, html: `<bx-button>Submit request</bx-button>${button('', 'Save draft')}` },
  {
    name: 'Vertical toolbar',
    tag: 'bx-button-group',
    settings: { label: 'Pages of results', orientation: 'vertical', toolbar: true },
    html: [button('icon-start="arrow-left"', 'Previous'), button('icon-end="arrow-right"', 'Next')].join(''),
  },
];
