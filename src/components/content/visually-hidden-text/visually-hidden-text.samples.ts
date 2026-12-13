import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Link with hidden context', html: '<a href="#report">Read more<span class="bx-visually-hidden-text"> about the October report</span></a>' },
  { name: 'Button with hidden label', html: '<bx-button variant="secondary">Delete<span class="bx-visually-hidden-text"> storefront-prod</span></bx-button>' },
  { name: 'Table heading hidden', html: '<table><tr><th><span class="bx-visually-hidden-text">Actions</span></th><td>Edit</td></tr></table>' },
];
