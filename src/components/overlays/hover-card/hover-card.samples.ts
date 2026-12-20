import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Person, open',
    tag: 'cf-hover-card',
    settings: { open: true, label: 'About Dana Ortiz' },
    html: `<cf-link slot="trigger" href="#dana">Dana Ortiz</cf-link>
<div class="cf-stack cf-stack--tight"><div class="cf-cluster cf-cluster--nowrap"><cf-avatar name="Dana Ortiz" decorative></cf-avatar><div><strong>Dana Ortiz</strong><br>Records manager, Denver</div></div><p>Usually replies within 1 business day.</p><cf-link href="mailto:dana@example.com">Send an email</cf-link></div>`,
  },
  {
    name: 'Project in a sentence, closed',
    html: '<p class="cf-paragraph cf-body-text">The report covers <cf-hover-card label="About Storefront"><cf-link slot="trigger" href="#storefront">Storefront</cf-link><strong>Storefront</strong><br>In production since March 2024. Owned by the Records team.</cf-hover-card> and two smaller projects.</p>',
  },
  {
    name: 'Definition of a term, opens at once',
    tag: 'cf-hover-card',
    settings: { label: 'What uptime means', delay: 0 },
    html: '<cf-link slot="trigger" href="#uptime">Uptime</cf-link>The share of the month in which the service answered every check.',
  },
];
