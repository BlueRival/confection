import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Brand band as the bar of a header',
    html: '<header class="cf-band cf-band--brand cf-band--tight"><div class="cf-container cf-cluster cf-cluster--between"><strong class="cf-heading cf-heading--title-md">Parcel desk</strong><div class="cf-cluster"><a class="cf-link" href="#help">Help</a><cf-button variant="secondary" size="sm">Sign out</cf-button></div></div></header>',
  },
  {
    name: 'Subtle band with a line above, as a footer',
    html: '<footer class="cf-band cf-band--subtle cf-band--line-above"><div class="cf-container cf-cluster cf-cluster--between"><p class="cf-caption-text">Parcel desk, a service of the records team</p><div class="cf-cluster"><a class="cf-link" href="#privacy">Privacy</a><a class="cf-link" href="#terms">Terms</a></div></div></footer>',
  },
  {
    name: 'Loose band as a hero, and a light bar with a brand line below',
    html: '<div><div class="cf-band cf-band--tight cf-band--line-below"><div class="cf-container"><strong class="cf-heading cf-heading--title-md">Parcel desk</strong></div></div><section class="cf-band cf-band--brand cf-band--loose"><div class="cf-container cf-stack"><h2 class="cf-heading cf-heading--display-sm">Every parcel, one screen</h2><p class="cf-lead-paragraph">Follow each delivery from the depot to the door.</p></div></section></div>',
  },
];
