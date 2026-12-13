import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Default address with a label",
    html: `<address class="bx-address-block"><p class="bx-address-block__label">Mailing address</p><p class="bx-address-block__name">Ms. Priya Raman, Director</p><p class="bx-address-block__line">Parks department</p><p class="bx-address-block__line">200 Sample Street</p><p class="bx-address-block__line">Exampleville, CO 80001</p></address>`,
  },
  {
    name: "Window envelope address",
    html: `<div class="bx-letterhead bx-letterhead--preview"><div class="bx-letterhead__page">
  <header class="bx-letterhead__header"><div class="bx-letterhead__logo"><svg width="48" height="48" viewBox="0 0 48 48" role="img" aria-label="Logo"><rect width="48" height="48" rx="10" style="fill: var(--bx-color-dataviz-categorical-1)"></rect><circle cx="24" cy="24" r="11" style="fill: none; stroke: var(--bx-color-text-on-brand); stroke-width: 5"></circle><circle cx="24" cy="24" r="3" style="fill: var(--bx-color-text-on-brand)"></circle></svg></div><div class="bx-letterhead__sender"><address class="bx-address-block bx-address-block--compact"><p class="bx-address-block__name">Records office</p><p class="bx-address-block__line">100 Example Avenue</p><p class="bx-address-block__line">Exampleville, CO 80000</p><p class="bx-address-block__line">records.example</p></address></div></header>
  <div class="bx-letterhead__body"><p class="bx-paragraph">November 2, 2026</p><address class="bx-address-block bx-address-block--window"><p class="bx-address-block__name">Ms. Priya Raman, Director</p><p class="bx-address-block__line">Parks department</p><p class="bx-address-block__line">200 Sample Street</p><p class="bx-address-block__line">Exampleville, CO 80001</p></address><p class="bx-paragraph">Dear Ms. Raman:</p></div>
</div></div>`,
  },
  {
    name: "Compact address for a sender",
    html: `<address class="bx-address-block bx-address-block--compact"><p class="bx-address-block__label">Return address</p><p class="bx-address-block__name">Library district</p><p class="bx-address-block__line">300 Sample Road</p><p class="bx-address-block__line">Lakewood, CO 80215</p></address>`,
  },
];
