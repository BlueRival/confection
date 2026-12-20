import type { Sample } from '../../../../spec-support/sample.ts';

const row = (name: string, label: string, value: string, extra = ''): string =>
  `<cf-check-your-answers-row name="${name}" label="${label}" value="${value}" change-href="#step-${name}"${extra}></cf-check-your-answers-row>`;
const section = (heading: string, rows: readonly string[]): string =>
  `<cf-check-your-answers-section heading="${heading}">${rows.join('')}</cf-check-your-answers-section>`;
const ANSWERS = [
  section('Project', [
    row('name', 'Project name', 'records-storefront-prod'),
    row('environment', 'Environment', 'Production'),
    row('budget', 'Monthly budget', '$12,000'),
  ]),
  section('Contact', [row('contact', 'Technical contact', 'Dana Ortiz'), row('email', 'Email address', 'dana.ortiz@example.test')]),
];

export const samples: readonly Sample[] = [
  {
    name: 'Answers with Change links',
    tag: 'cf-check-your-answers',
    settings: {
      eyebrow: 'Project request',
      progress: 100,
      progressLabel: 'Request progress',
      heading: 'Check your answers before you submit',
      backLabel: 'Back',
      declarationLabel: 'I confirm that the details are correct and the budget is approved.',
    },
    html: ANSWERS.join(''),
  },
  {
    name: 'Declaration error',
    tag: 'cf-check-your-answers',
    settings: {
      heading: 'Check your answers',
      progress: 100,
      backLabel: 'Back',
      declarationLabel: 'I confirm that the details are correct.',
      showError: true,
      submitLabel: 'Send request',
    },
    html: ANSWERS.join(''),
  },
  {
    name: 'Optional answer not provided',
    tag: 'cf-check-your-answers',
    settings: {
      eyebrow: 'Contact update',
      progress: 80,
      heading: 'Check the new contact',
      headingLevel: 2,
      declarationLabel: 'I confirm that the contact agrees to receive approval notices.',
      declared: true,
    },
    html: section('Contact', [
      row('contact', 'Technical contact', 'Dana Ortiz'),
      '<cf-check-your-answers-row name="phone" label="Phone number" value="" change-href="#step-phone" add-label="Add a phone number" empty-text="Not provided"></cf-check-your-answers-row>',
    ]),
  },
];
