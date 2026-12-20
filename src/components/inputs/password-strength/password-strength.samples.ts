import type { Sample } from '../../../../spec-support/sample.ts';

const rules = [
  { text: 'At least 12 characters', pattern: '.{12,}' },
  { text: 'A number', pattern: '[0-9]' },
  { text: 'A letter', pattern: '\\p{L}' },
];

export const samples: readonly Sample[] = [
  {
    name: 'Wrapping a field, 2 of 3 rules met',
    tag: 'cf-password-strength',
    settings: { rules },
    html: '<cf-password-input label="New password" autocomplete="new-password" value="maple7"></cf-password-input>',
  },
  {
    name: 'Every rule met',
    tag: 'cf-password-strength',
    settings: { rules },
    html: '<cf-password-input label="New password" autocomplete="new-password" value="maple river 7 lantern"></cf-password-input>',
  },
  {
    name: 'For a field by id, with its own heading',
    tag: 'cf-password-strength',
    settings: {
      for: 'sample-passcode',
      heading: 'Choose a passcode with:',
      rules: [{ text: 'Exactly 6 digits, and no other characters', pattern: '^[0-9]{6}$' }],
    },
    html: '',
  },
];
