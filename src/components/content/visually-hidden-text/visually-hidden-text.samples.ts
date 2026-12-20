import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Link with hidden context', html: '<a href="#report">Read more<span class="cf-visually-hidden-text"> about the October report</span></a>' },
  {
    name: 'Button with hidden label',
    html: '<cf-button variant="secondary">Delete<span class="cf-visually-hidden-text"> storefront-prod</span></cf-button>',
  },
  { name: 'Table heading hidden', html: '<table><tr><th><span class="cf-visually-hidden-text">Actions</span></th><td>Edit</td></tr></table>' },
];
