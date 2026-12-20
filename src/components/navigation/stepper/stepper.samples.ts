import type { Sample } from '../../../../spec-support/sample.ts';

const steps = [
  { label: 'Details', href: '#details' },
  { label: 'Documents', href: '#documents' },
  { label: 'Review', href: '#review' },
  { label: 'Payment', href: '#payment' },
];
const step = (text: string, href: string) => `<cf-stepper-step href="${href}">${text}</cf-stepper-step>`;

export const samples: readonly Sample[] = [
  { name: 'Steps as a setting, second step current', tag: 'cf-stepper', settings: { steps, current: 2 }, html: '' },
  {
    name: 'Vertical steps as items, one with an error',
    tag: 'cf-stepper',
    settings: { vertical: true, current: 3, errorStep: 2, label: 'Application progress' },
    html: [step('Account', '#account'), step('Profile', '#profile'), step('Confirm', '#confirm')].join(''),
  },
  { name: 'Steps without links', tag: 'cf-stepper', settings: { steps, current: 3, noLinks: true }, html: '' },
];
