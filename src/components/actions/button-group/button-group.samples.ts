import type { Sample } from '../../../../spec-support/sample.ts';

const button = (settings: string, text: string): string => `<cf-button variant="secondary" ${settings}>${text}</cf-button>`;

export const samples: readonly Sample[] = [
  {
    name: 'Attached actions on one report',
    tag: 'cf-button-group',
    settings: { label: 'Share the October cost report' },
    html: [button('icon-start="download"', 'Download'), button('icon-start="copy"', 'Copy link'), button('icon-start="mail"', 'Email report')].join(
      '',
    ),
  },
  {
    name: 'Spaced actions of a form',
    tag: 'cf-button-group',
    settings: { label: 'Submit the request', variant: 'spaced' },
    html: `<cf-button>Submit request</cf-button>${button('', 'Save draft')}`,
  },
  {
    name: 'Vertical toolbar',
    tag: 'cf-button-group',
    settings: { label: 'Pages of results', orientation: 'vertical', toolbar: true },
    html: [button('icon-start="arrow-left"', 'Previous'), button('icon-end="arrow-right"', 'Next')].join(''),
  },
];
