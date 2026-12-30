import type { Sample } from '../../../../spec-support/sample.ts';

const step = (label: string, content = '', href = ''): string =>
  `<cf-stepper-step label="${label}"${href ? ` href="${href}"` : ''}>${content}</cf-stepper-step>`;
const form = (fields: string): string => `<cf-form><form novalidate class="cf-stack">${fields}</form></cf-form>`;
const text = (words: string): string => `<p class="cf-paragraph cf-body-text">${words}</p>`;

const REQUEST = [
  step('Workload', form('<cf-text-input name="workload" label="Workload name" hint="The name your team uses for the application."></cf-text-input>')),
  step(
    'Budget',
    form(
      '<cf-text-input name="budget" label="Monthly budget" prefix-text="$" inputmode="numeric" width="10" hint="Whole dollars, for example 12000."></cf-text-input><cf-text-input name="billing" label="Billing code" width="10" hint="The 8 characters on your budget sheet."></cf-text-input>',
    ),
  ),
  step('Contacts', form('<cf-text-input name="contact" label="Technical contact email address" type="email"></cf-text-input>')),
  '<cf-button slot="actions" variant="secondary">Save for later</cf-button>',
].join('');

const IMPORT = [
  step('Upload the file', text('customers-2026.csv, 1,240 rows.')),
  step(
    'Match the columns',
    `${text('Each column of the file goes to one field. Check the three that were matched by name.')}<cf-key-value-list variant="bordered"><cf-key-value-list-row label="Company">Customer name</cf-key-value-list-row><cf-key-value-list-row label="Mail">Email address</cf-key-value-list-row><cf-key-value-list-row label="Town">City</cf-key-value-list-row></cf-key-value-list>`,
  ),
  step('Check the rows', text('Rows with a problem are listed here before anything is saved.')),
  step('Import', text('The import runs in the background. You can leave the page.')),
].join('');

export const samples: readonly Sample[] = [
  {
    name: 'A form in steps, across',
    tag: 'cf-stepper',
    settings: { current: 2, label: 'Request a workload' },
    html: REQUEST,
  },
  {
    name: 'A workflow that is not a form, down',
    tag: 'cf-stepper',
    settings: { vertical: true, current: 2, label: 'Import customers', continueLabel: 'Check the rows' },
    html: IMPORT,
  },
  {
    name: 'The position alone, with links back and a step with an error',
    tag: 'cf-stepper',
    settings: { current: 4, errorStep: 2, label: 'Application progress' },
    html: [step('Details', '', '#details'), step('Documents', '', '#documents'), step('Review', '', '#review'), step('Payment')].join(''),
  },
];
