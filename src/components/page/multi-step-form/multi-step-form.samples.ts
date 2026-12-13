import type { Sample } from '../../../../spec-support/sample.ts';

const step = (heading: string, fields: string): string => `<bx-form-step heading="${heading}">${fields}</bx-form-step>`;
const STEPS = [
  step('Tell us about the workload', '<bx-text-input name="workload" label="Workload name" hint="The name your team uses for the application."></bx-text-input><bx-textarea name="description" label="What does the workload do?" hint="Describe it in 1 or 2 sentences." rows="4"></bx-textarea>'),
  step('Budget and billing', '<bx-text-input name="budget" label="Monthly budget" prefix-text="$" inputmode="numeric" width="10" hint="Whole dollars, for example 12000."></bx-text-input><bx-text-input name="billing" label="Billing code" width="10" hint="Use the 8 characters on your budget approval letter."></bx-text-input>'),
  step('Who are the contacts?', '<bx-text-input name="contactName" label="Technical contact name"></bx-text-input><bx-text-input name="contactEmail" label="Technical contact email address" type="email"></bx-text-input>'),
].join('');
const REVIEW =
  '<bx-check-your-answers slot="review" eyebrow="Request a cloud project" progress="100" progress-label="Request progress" heading="Check your answers before you submit" back-label="Back" declaration-label="I confirm that the information in this request is correct."><bx-check-your-answers-section heading="Workload"><bx-check-your-answers-row name="workload" label="Workload name" value="Storefront portal" change-href="#step-1"></bx-check-your-answers-row></bx-check-your-answers-section><bx-check-your-answers-section heading="Budget and billing"><bx-check-your-answers-row name="budget" label="Monthly budget" value="$12,000.00" change-href="#step-2"></bx-check-your-answers-row></bx-check-your-answers-section></bx-check-your-answers>';

export const samples: readonly Sample[] = [
  { name: 'First step', tag: 'bx-multi-step-form', settings: { heading: 'Request a cloud project', saveLabel: 'Save and come back later' }, html: STEPS },
  {
    name: 'Second step with errors',
    tag: 'bx-multi-step-form',
    settings: {
      heading: 'Request a cloud project',
      step: 1,
      stepLabel: 'Page',
      progressLabel: 'Request progress',
      backLabel: 'Go back',
      continueLabel: 'Save and continue',
      errors: [
        { href: '#f-budget', message: 'Enter a monthly budget' },
        { href: '#f-billing', message: 'Enter the 8-character billing code' },
      ],
    },
    html: STEPS,
  },
  { name: 'Review page', tag: 'bx-multi-step-form', settings: { heading: 'Request a cloud project', headingLevel: 2, step: 2, view: 'review' }, html: STEPS + REVIEW },
];
