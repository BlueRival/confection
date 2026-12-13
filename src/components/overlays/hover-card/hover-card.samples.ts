import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Person, open', tag: 'bx-hover-card', settings: { open: true, label: 'About Dana Ortiz' },
    html: `<bx-link slot="trigger" href="#dana">Dana Ortiz</bx-link>
<div class="bx-stack bx-stack--tight"><div class="bx-cluster bx-cluster--nowrap"><bx-avatar name="Dana Ortiz" decorative></bx-avatar><div><strong>Dana Ortiz</strong><br>Records manager, Denver</div></div><p>Usually replies within 1 business day.</p><bx-link href="mailto:dana@example.com">Send an email</bx-link></div>`,
  },
  {
    name: 'Project in a sentence, closed',
    html: '<p class="bx-paragraph bx-body-text">The report covers <bx-hover-card label="About Storefront"><bx-link slot="trigger" href="#storefront">Storefront</bx-link><strong>Storefront</strong><br>In production since March 2024. Owned by the Records team.</bx-hover-card> and two smaller projects.</p>',
  },
  {
    name: 'Definition of a term, opens at once', tag: 'bx-hover-card', settings: { label: 'What uptime means', delay: 0 },
    html: '<bx-link slot="trigger" href="#uptime">Uptime</bx-link>The share of the month in which the service answered every check.',
  },
];
