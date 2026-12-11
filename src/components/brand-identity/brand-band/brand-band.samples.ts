import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Thin band",
    html: "<div class=\"bx-brand-band bx-brand-band--thin\" aria-hidden=\"true\"></div>",
  },
  {
    name: "Thick band",
    html: "<div class=\"bx-brand-band bx-brand-band--thick\" aria-hidden=\"true\"></div>",
  },
  {
    name: "Thin and thick bands on cards",
    html: "<div class=\"bx-stack bx-stack--loose\"><bx-card heading=\"Web page header and email: thin\"><div slot=\"media\" class=\"bx-brand-band bx-brand-band--thin\" aria-hidden=\"true\"></div><p>The thin band is 4 pixels tall. It sits at the top edge of the header and spans its full width.</p></bx-card><bx-card heading=\"Document cover and slide: thick\"><div slot=\"media\" class=\"bx-brand-band bx-brand-band--thick\" aria-hidden=\"true\"></div><p>The thick band is 8 pixels tall. It sits at the top edge of the cover page or the slide.</p></bx-card></div>",
  },
];
