import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Letterhead with a rule",
    html: `<div class="bx-letterhead"><header class="bx-letterhead__header"><div class="bx-letterhead__logo"><svg width="48" height="48" viewBox="0 0 48 48" role="img" aria-label="Logo"><rect width="48" height="48" rx="10" style="fill: var(--bx-color-dataviz-categorical-1)"></rect></svg></div><div class="bx-letterhead__sender"><address class="bx-address-block bx-address-block--compact"><p class="bx-address-block__name">Records office</p><p class="bx-address-block__line">100 Example Avenue</p><p class="bx-address-block__line">Exampleville, CO 80000</p><p class="bx-address-block__line">records.example</p></address></div></header><hr class="bx-letterhead__rule" /></div>`,
  },
  {
    name: "Letterhead on an empty page",
    html: `<div class="bx-letterhead bx-letterhead--preview"><div class="bx-letterhead__page"><header class="bx-letterhead__header"><div class="bx-letterhead__logo"><svg width="48" height="48" viewBox="0 0 48 48" role="img" aria-label="Logo"><rect width="48" height="48" rx="10" style="fill: var(--bx-color-dataviz-categorical-1)"></rect></svg></div><div class="bx-letterhead__sender"><address class="bx-address-block bx-address-block--compact"><p class="bx-address-block__name">Records office</p><p class="bx-address-block__line">100 Example Avenue</p><p class="bx-address-block__line">Exampleville, CO 80000</p><p class="bx-address-block__line">records.example</p></address></div></header><div class="bx-letterhead__body"></div></div></div>`,
  },
  {
    name: "Letterhead on a letter",
    html: `<div class="bx-letterhead bx-letterhead--preview"><div class="bx-letterhead__page"><header class="bx-letterhead__header"><div class="bx-letterhead__logo"><svg width="48" height="48" viewBox="0 0 48 48" role="img" aria-label="Logo"><rect width="48" height="48" rx="10" style="fill: var(--bx-color-dataviz-categorical-1)"></rect></svg></div><div class="bx-letterhead__sender"><address class="bx-address-block bx-address-block--compact"><p class="bx-address-block__name">Records office</p><p class="bx-address-block__line">100 Example Avenue</p><p class="bx-address-block__line">Exampleville, CO 80000</p><p class="bx-address-block__line">records.example</p></address></div></header><div class="bx-letterhead__body"><p class="bx-paragraph">November 2, 2026</p><address class="bx-address-block bx-address-block--window"><p class="bx-address-block__line">Ms. Priya Raman, Director</p><p class="bx-address-block__line">Parks department</p><p class="bx-address-block__line">200 Sample Street</p><p class="bx-address-block__line">Exampleville, CO 80001</p></address><p class="bx-paragraph"><strong>Re: Approval of project parks-portal-prod</strong></p><p class="bx-paragraph">Dear Ms. Raman:</p><p class="bx-paragraph">The Records office approved your request for the project parks-portal-prod on November 2, 2026. The platform team will create the project by November 9, 2026.</p></div></div></div>`,
  },
];
