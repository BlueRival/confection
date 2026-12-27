import type { Sample } from '../../../../spec-support/sample.ts';

// The picture of the card: a small drawing of a bar chart, in the colors of the tokens.
const PICTURE =
  '<svg slot="media" width="160" height="120" viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Bar chart of spending for 5 weeks" style="background: var(--cf-color-background-surface-subtle)">' +
  [
    [20, 70],
    [46, 52],
    [72, 60],
    [98, 38],
    [124, 46],
  ]
    .map(([x, y]) => `<rect x="${x}" y="${y}" width="16" height="${100 - (y ?? 0)}" fill="var(--cf-color-background-brand)"></rect>`)
    .join('') +
  '<line x1="12" y1="100" x2="148" y2="100" stroke="var(--cf-color-border-strong)" stroke-width="2"></line></svg>';

export const samples: readonly Sample[] = [
  {
    name: 'Outlined, with a heading and text',
    tag: 'cf-card',
    settings: { eyebrow: 'Guide', heading: 'Request a new project', meta: 'Updated October 28, 2026' },
    html: '<p>Fill in the request form. The platform team reviews each request within two working days.</p>',
  },
  {
    name: 'Accent, the whole card is a link, with a button of its own',
    tag: 'cf-card',
    settings: {
      variant: 'accent',
      eyebrow: 'Guide',
      heading: 'Landing zone quick start',
      headingLevel: 2,
      href: '#quick-start',
      cue: 'Read the guide',
    },
    html: '<p>Set up a first project in the landing zone in about ten minutes.</p><cf-button slot="footer" variant="secondary" size="sm" icon-start="bookmark">Save for later</cf-button>',
  },
  {
    name: 'Elevated, horizontal, with media',
    tag: 'cf-card',
    settings: { variant: 'elevated', horizontal: true, heading: 'Cost report for October' },
    html: `${PICTURE}<p>Spending stayed under the monthly budget.</p>`,
  },
];
