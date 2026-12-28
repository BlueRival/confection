import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Two columns, with fields that take both',
    tag: 'cf-form-layout',
    settings: { columns: 2 },
    html: `<cf-text-input label="First name" autocomplete="given-name"></cf-text-input>
<cf-text-input label="Last name" autocomplete="family-name"></cf-text-input>
<cf-text-input data-columns="2" label="Email" type="email" autocomplete="email"></cf-text-input>
<cf-textarea data-columns="2" label="Message"></cf-textarea>`,
  },
  {
    name: 'Six columns, with fields of different widths',
    tag: 'cf-form-layout',
    settings: { columns: 6 },
    html: `<cf-text-input data-columns="4" label="Name on the card" autocomplete="cc-name"></cf-text-input>
<cf-text-input data-columns="2" label="Postal code" autocomplete="postal-code"></cf-text-input>
<cf-text-input data-columns="3" label="Card number" inputmode="numeric" autocomplete="cc-number"></cf-text-input>
<cf-text-input data-columns="2" label="Expires" hint="Month and year" autocomplete="cc-exp"></cf-text-input>
<cf-text-input label="CVC" inputmode="numeric" autocomplete="cc-csc"></cf-text-input>`,
  },
  {
    name: 'A field that does not fit starts the next line, and the order stays',
    tag: 'cf-form-layout',
    settings: { columns: 3, wrapBelow: '28rem' },
    html: `<cf-text-input label="1. City"></cf-text-input>
<cf-text-input label="2. Region"></cf-text-input>
<cf-text-input data-columns="2" label="3. Contact, two columns wide"></cf-text-input>
<cf-text-input label="4. Extension"></cf-text-input>`,
  },
];
