import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Link to a page of the site',
    tag: 'cf-link-card',
    settings: { eyebrow: 'Guide', heading: 'Request a new project', href: '#request', cue: 'Read the guide' },
    html: 'What to prepare, who approves, and how long a request takes.',
  },
  {
    name: 'Accent',
    tag: 'cf-link-card',
    settings: { variant: 'accent', eyebrow: 'Start here', heading: 'Landing zone quick start', href: '#quick-start', headingLevel: 2 },
    html: 'Set up a first project in the landing zone in about ten minutes.',
  },
  {
    name: 'Link to another site, elevated',
    tag: 'cf-link-card',
    settings: {
      variant: 'elevated',
      eyebrow: 'Hosting provider',
      heading: 'Hosting service documentation',
      href: '#documentation',
      external: true,
      cue: 'Open documentation',
    },
    html: 'The reference of the hosting provider for every service.',
  },
];
