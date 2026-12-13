import type { Sample } from '../../../../spec-support/sample.ts';

const rules = [
  { text: 'At least 12 characters', pattern: '.{12,}' },
  { text: 'A number', pattern: '[0-9]' },
  { text: 'A letter', pattern: '\\p{L}' },
];

export const samples: readonly Sample[] = [
  { name: 'Wrapping a field, 2 of 3 rules met', tag: 'bx-password-strength', settings: { rules }, html: '<bx-password-input label="New password" autocomplete="new-password" value="maple7"></bx-password-input>' },
  { name: 'Every rule met', tag: 'bx-password-strength', settings: { rules }, html: '<bx-password-input label="New password" autocomplete="new-password" value="maple river 7 lantern"></bx-password-input>' },
  { name: 'For a field by id, with its own heading', tag: 'bx-password-strength', settings: { for: 'sample-passcode', heading: 'Choose a passcode with:', rules: [{ text: 'Exactly 6 digits, and no other characters', pattern: '^[0-9]{6}$' }] }, html: '' },
];
