import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Default address with a label',
    html: `<address class="cf-address-block"><p class="cf-address-block__label">Mailing address</p><p class="cf-address-block__name">Ms. Priya Raman, Director</p><p class="cf-address-block__line">Parks department</p><p class="cf-address-block__line">200 Sample Street</p><p class="cf-address-block__line">Exampleville, CO 80001</p></address>`,
  },
  {
    name: 'Window envelope address',
    html: `<div class="cf-letterhead cf-letterhead--preview"><div class="cf-letterhead__page">
  <header class="cf-letterhead__header"><div class="cf-letterhead__logo"><svg width="48" height="48" viewBox="0 0 48 48" role="img" aria-label="Logo"><rect width="48" height="48" rx="10" style="fill: var(--cf-color-dataviz-categorical-1)"></rect><circle cx="24" cy="24" r="11" style="fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5"></circle><circle cx="24" cy="24" r="3" style="fill: var(--cf-color-text-on-brand)"></circle></svg></div><div class="cf-letterhead__sender"><address class="cf-address-block cf-address-block--compact"><p class="cf-address-block__name">Records office</p><p class="cf-address-block__line">100 Example Avenue</p><p class="cf-address-block__line">Exampleville, CO 80000</p><p class="cf-address-block__line">records.example</p></address></div></header>
  <div class="cf-letterhead__body"><p class="cf-paragraph">November 2, 2026</p><address class="cf-address-block cf-address-block--window"><p class="cf-address-block__name">Ms. Priya Raman, Director</p><p class="cf-address-block__line">Parks department</p><p class="cf-address-block__line">200 Sample Street</p><p class="cf-address-block__line">Exampleville, CO 80001</p></address><p class="cf-paragraph">Dear Ms. Raman:</p></div>
</div></div>`,
  },
  {
    name: 'Compact address for a sender',
    html: `<address class="cf-address-block cf-address-block--compact"><p class="cf-address-block__label">Return address</p><p class="cf-address-block__name">Library district</p><p class="cf-address-block__line">300 Sample Road</p><p class="cf-address-block__line">Lakewood, CO 80215</p></address>`,
  },
];
