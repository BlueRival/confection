import type { Sample } from '../../../../spec-support/sample.ts';

const FIELDS = '<bx-form-field label="First name"><input class="bx-text-input" name="first" value="Dana"></bx-form-field><bx-form-field label="Last name"><input class="bx-text-input" name="last" value="Reyes"></bx-form-field>';

export const samples: readonly Sample[] = [
  { name: 'With a hint', tag: 'bx-fieldset', settings: { legend: 'Contact name', hint: 'The name on the account.' }, html: FIELDS },
  { name: 'Page heading legend with an error', tag: 'bx-fieldset', settings: { legend: 'Contact name', size: 'page-heading', error: 'Enter a first and a last name' }, html: FIELDS },
  { name: 'Disabled, with a row', tag: 'bx-fieldset', settings: { legend: 'Maintenance window', disabled: true }, html: '<bx-form-field slot="row" label="Starts"><input class="bx-text-input" value="02:00"></bx-form-field><bx-form-field slot="row" label="Ends"><input class="bx-text-input" value="04:00"></bx-form-field>' },
];
