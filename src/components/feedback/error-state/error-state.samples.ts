import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Region error with a reference',
    tag: 'cf-error-state',
    settings: { variant: 'region', heading: 'We could not load the budget summary', reference: '7F3K-92QD', time: '14:32 UTC' },
    html: 'Your data is safe and nothing was changed. Try again in a few minutes. If the problem continues, contact the records team.',
  },
  {
    name: 'Page error',
    tag: 'cf-error-state',
    settings: { variant: 'page', heading: 'We could not load your projects' },
    html: 'Your projects and their settings are safe. Try again in a few minutes. If the problem continues, contact the records team and give them the reference code.',
  },
  {
    name: 'Retrying after a failed save',
    tag: 'cf-error-state',
    settings: { variant: 'region', heading: 'We could not save your changes', reference: 'Q82M-41TB', retrying: true },
    html: 'Your changes are not saved. They stay on this page, so you can try again without entering them a second time.',
  },
];
