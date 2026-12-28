import type { Sample } from '../../../../spec-support/sample.ts';

const article = (heading: string, ...texts: string[]): string =>
  `<article><h3 class="cf-heading cf-heading--title-md">${heading}</h3>${texts.map((text) => `<p>${text}</p>`).join('')}</article>`;

const PORTAL = article(
  'Project portal opens November 16',
  'Staff request projects, track approvals, and see monthly cost in one place.',
  'Each department names 2 portal administrators by November 13, 2026.',
);
const NAMES = article(
  'Project IDs follow a new standard',
  'Every new project ID has the form department-workload-environment, such as parks-portal-prod.',
  'Existing projects keep their IDs.',
);
const DISCOUNT = article(
  'Virtual machine discount ends November 30',
  'A commitment of 12 months at $18,500 per month saves about $61,000 over the year.',
);
const FINDINGS = article(
  'Critical findings fell to 3',
  'Open Critical findings fell from 5 to 3 in October 2026. One of them is past its target of 7 days.',
);

export const samples: readonly Sample[] = [
  { name: 'Articles in two columns', html: `<div class="cf-text-columns">${PORTAL}${NAMES}${DISCOUNT}${FINDINGS}</div>` },
  {
    name: 'Up to three columns, with a line between them',
    html: `<div class="cf-text-columns cf-text-columns--three cf-text-columns--ruled">${NAMES}${PORTAL}${FINDINGS}${DISCOUNT}</div>`,
  },
  {
    name: 'A heading across the columns, and a card that stays whole',
    html: `<div class="cf-text-columns"><h2 class="cf-heading cf-text-columns__across">Platform update, November 2026</h2>${PORTAL}${DISCOUNT}<cf-card class="cf-text-columns__whole" heading="Office hours">The platform team answers questions on November 9, 2026 at 10:00 UTC.</cf-card>${FINDINGS}</div>`,
  },
];
