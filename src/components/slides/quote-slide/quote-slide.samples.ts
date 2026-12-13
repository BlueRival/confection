import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Key message',
    html: '<section class="cf-slide-frame cf-quote-slide" aria-label="Quote slide"><div class="cf-slide-frame__body cf-quote-slide__body"><figure class="cf-quote-slide__quote"><h2 class="cf-quote-slide__statement">Every business unit workload runs inside the same security controls.</h2></figure></div><footer class="cf-slide-footer"><p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p><div class="cf-slide-footer__number"><p class="cf-slide-number">17</p></div></footer></section>',
  },
  {
    name: 'Quotation without attribution',
    html: '<section class="cf-slide-frame cf-quote-slide" aria-label="Quote slide"><div class="cf-slide-frame__body cf-quote-slide__body"><figure class="cf-quote-slide__quote"><h2 class="cf-quote-slide__statement">"The landing zone gave us a production environment in 6 weeks."</h2></figure></div><footer class="cf-slide-footer"><p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p><div class="cf-slide-footer__number"><p class="cf-slide-number">17</p></div></footer></section>',
  },
  {
    name: 'Quotation with attribution',
    html: '<section class="cf-slide-frame cf-quote-slide" aria-label="Quote slide"><div class="cf-slide-frame__body cf-quote-slide__body"><figure class="cf-quote-slide__quote"><h2 class="cf-quote-slide__statement">"The first cutover took one weekend, and filers noticed nothing."</h2><figcaption class="cf-quote-slide__attribution">Director of Information Technology, Records team</figcaption></figure></div><footer class="cf-slide-footer"><p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p><div class="cf-slide-footer__number"><p class="cf-slide-number">12</p></div></footer></section>',
  },
];
