import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Key message',
    html: '<section class="bx-slide-frame bx-quote-slide" aria-label="Quote slide"><div class="bx-slide-frame__body bx-quote-slide__body"><figure class="bx-quote-slide__quote"><h2 class="bx-quote-slide__statement">Every business unit workload runs inside the same security controls.</h2></figure></div><footer class="bx-slide-footer"><p class="bx-slide-footer__name">Cloud platform briefing, October 2026</p><div class="bx-slide-footer__number"><p class="bx-slide-number">17</p></div></footer></section>',
  },
  {
    name: 'Quotation without attribution',
    html: '<section class="bx-slide-frame bx-quote-slide" aria-label="Quote slide"><div class="bx-slide-frame__body bx-quote-slide__body"><figure class="bx-quote-slide__quote"><h2 class="bx-quote-slide__statement">"The landing zone gave us a production environment in 6 weeks."</h2><figcaption class="bx-quote-slide__attribution">undefined</figcaption></figure></div><footer class="bx-slide-footer"><p class="bx-slide-footer__name">Cloud platform briefing, October 2026</p><div class="bx-slide-footer__number"><p class="bx-slide-number">17</p></div></footer></section>',
  },
  {
    name: 'Quotation with attribution',
    html: '<section class="bx-slide-frame bx-quote-slide" aria-label="Quote slide"><div class="bx-slide-frame__body bx-quote-slide__body"><figure class="bx-quote-slide__quote"><h2 class="bx-quote-slide__statement">"The first cutover took one weekend, and filers noticed nothing."</h2><figcaption class="bx-quote-slide__attribution">Director of Information Technology, Records team</figcaption></figure></div><footer class="bx-slide-footer"><p class="bx-slide-footer__name">Cloud platform briefing, October 2026</p><div class="bx-slide-footer__number"><p class="bx-slide-number">12</p></div></footer></section>',
  },
];
