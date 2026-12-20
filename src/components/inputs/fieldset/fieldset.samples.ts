import type { Sample } from '../../../../spec-support/sample.ts';

const FIELDS =
  '<cf-form-field label="First name"><input class="cf-text-input" name="first" value="Dana"></cf-form-field><cf-form-field label="Last name"><input class="cf-text-input" name="last" value="Reyes"></cf-form-field>';

export const samples: readonly Sample[] = [
  { name: 'With a hint', tag: 'cf-fieldset', settings: { legend: 'Contact name', hint: 'The name on the account.' }, html: FIELDS },
  {
    name: 'Page heading legend with an error',
    tag: 'cf-fieldset',
    settings: { legend: 'Contact name', size: 'page-heading', error: 'Enter a first and a last name' },
    html: FIELDS,
  },
  {
    name: 'Disabled, with a row',
    tag: 'cf-fieldset',
    settings: { legend: 'Maintenance window', disabled: true },
    html: '<cf-form-field slot="row" label="Starts"><input class="cf-text-input" value="02:00"></cf-form-field><cf-form-field slot="row" label="Ends"><input class="cf-text-input" value="04:00"></cf-form-field>',
  },
];
