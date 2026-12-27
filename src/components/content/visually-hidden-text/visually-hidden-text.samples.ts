import type { Sample } from '../../../../spec-support/sample.ts';

// Under each sample: what a screen reader says of it, because the screen does not show the hidden words.
const heard = (words: string): string => `<p class="cf-caption-text">A screen reader says: "${words}"</p>`;

export const samples: readonly Sample[] = [
  {
    name: 'Link that names its project',
    html: `<div class="cf-stack cf-stack--tight"><p class="cf-paragraph cf-body-text">storefront-prod: <a href="#storefront">View costs<span class="cf-visually-hidden-text"> of storefront-prod</span></a></p>${heard('View costs of storefront-prod, link')}</div>`,
  },
  {
    name: 'Meaning of an arrow',
    html: `<div class="cf-stack cf-stack--tight"><p class="cf-paragraph cf-body-text">Costs this month: <span aria-hidden="true">&uarr;</span><span class="cf-visually-hidden-text">up</span> 12 percent</p>${heard('Costs this month: up 12 percent')}</div>`,
  },
  {
    name: 'Button that names what it deletes',
    html: `<div class="cf-stack cf-stack--tight"><div><cf-button variant="secondary">Delete<span class="cf-visually-hidden-text"> storefront-prod</span></cf-button></div>${heard('Delete storefront-prod, button')}</div>`,
  },
];
