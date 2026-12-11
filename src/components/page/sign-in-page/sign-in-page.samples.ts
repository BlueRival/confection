import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const HELP: SampleValue = [
  { label: 'Trouble signing in', href: '#help' },
  { label: 'Contact the support team', href: '#contact' },
  { label: 'Accessibility statement', href: '#accessibility' },
];

export const samples: readonly Sample[] = [
  {
    name: 'Sign in with help links',
    tag: 'bx-sign-in-page',
    settings: { heading: 'Sign in to the cloud platform', buttonLabel: 'Sign in with your work account', help: HELP },
    html: 'Use your work email address to request and manage cloud projects for your team.',
  },
  {
    name: 'Session ended with a notice',
    tag: 'bx-sign-in-page',
    settings: { heading: 'You are signed out', buttonLabel: 'Sign in again', help: HELP.slice(0, 2) as SampleValue },
    html: 'Sign in again to continue where you stopped.<span slot="note">If you are on a shared computer, close the browser window to end your session.</span><bx-callout slot="notice" heading="Your session ended"><p>Your session ended because you were inactive for 20 minutes.</p></bx-callout>',
  },
  {
    name: 'Redirecting after sign in',
    tag: 'bx-sign-in-page',
    settings: { heading: 'Sign in to the cloud platform', headingLevel: 2, redirecting: true, redirectingText: 'Taking you to the work sign-in service', skipLabel: 'Skip to the sign-in button' },
    html: 'Use your work email address.<bx-error-callout slot="notice" heading="Sign-in failed">Try again, or contact the support team if the problem continues.</bx-error-callout>',
  },
];
