import type { Example } from '../../spec-support/sample.ts';
import { bar, foot, icon, part, picture } from './page-parts.ts';
import { melody } from '../shared/sample-melody.ts';
import { DUNES, FIELDS, LAKE, PEAKS } from '../shared/sample-pictures.ts';

const row = (heading: string, text: string, view: string): string =>
  `<div class="cf-grid cf-grid--cols-2 cf-grid--loose"><div class="cf-stack"><h2 class="cf-heading cf-heading--headline-md">${heading}</h2><p class="cf-body-text">${text}</p></div>${view}</div>`;
const plan = (name: string, price: string, text: string, points: readonly string[], button: string, variant = 'secondary'): string =>
  `<cf-card ${variant === 'primary' ? 'variant="accent"' : ''} heading="${name}" heading-level="3"><div class="cf-stack"><p><strong class="cf-heading cf-heading--headline-md">${price}</strong></p><p class="cf-body-text">${text}</p><ul class="cf-unordered-list">${points.map((point) => `<li>${point}</li>`).join('')}</ul></div><cf-button slot="footer" full-width variant="${variant}" href="#start">${button}</cf-button></cf-card>`;
const question = (heading: string, text: string): string => `<cf-details summary="${heading}">${text}</cf-details>`;
const SOFTWARE = `${bar('Rotaboard', ['Features', 'Prices', 'Help'], '<cf-button size="sm" variant="secondary" href="#sign-in">Sign in</cf-button>')}
${part(
  `<div class="cf-grid cf-grid--side-start cf-grid--loose"><div class="cf-stack"><h1 class="cf-heading cf-heading--display-sm">The rota for next week, done by Tuesday</h1><p class="cf-lead-paragraph">Rotaboard plans shifts for shops and cafes. It knows who can work when, and asks for swaps so you do not have to.</p><div><cf-button size="lg" href="#start">Try it free for 30 days</cf-button></div><p class="cf-caption-text">No card needed.</p></div>
  <cf-card variant="elevated"><cf-chart data-inner="hours"></cf-chart></cf-card></div>`,
  'cf-band--subtle',
)}
${part(`${row('Everyone says when they can work', 'Your team marks free days on their phone. You see gaps before they become a problem.', '<cf-table data-inner="free"></cf-table>')}
  ${row('Swaps without phone calls', 'Someone is ill? Rotaboard asks the people who are free and have the right training. The first yes gets the shift.', '<cf-chat label="A swap"><cf-chat-message author="Rotaboard" time="7:02 AM" datetime="2026-10-30T07:02"><p>Ben is ill on Friday. Can you take 8 a.m. to 2 p.m.?</p></cf-chat-message><cf-chat-message own time="7:05 AM" datetime="2026-10-30T07:05"><p>Yes, I can.</p></cf-chat-message><cf-chat-message author="Rotaboard" time="7:05 AM" datetime="2026-10-30T07:05"><p>Thank you. The shift is yours, and Ben knows.</p></cf-chat-message></cf-chat>')}`)}
${part(`<h2 class="cf-heading cf-heading--headline-lg">Prices</h2><div class="cf-grid cf-grid--cols-3">${plan('Corner shop', '$0', 'For one place.', ['Up to 8 people', 'Rota and swaps'], 'Start free')}${plan('High street', '$29 a month', 'For up to five places.', ['Any number of people', 'Hours sent to payroll', 'Help by phone'], 'Try it for 30 days', 'primary')}${plan('Chain', 'Ask us', 'For more than five places.', ['Your own rules for breaks', 'One contact person'], 'Talk to us')}</div>`)}
${part(`<h2 class="cf-heading cf-heading--headline-lg">Questions</h2><div>${question('Does my team have to install something?', 'No. The link we send them opens in the browser of any phone.')}${question('Can I bring my present rota?', 'Yes. Upload a spreadsheet, and check the result before anyone sees it.')}${question('What happens after 30 days?', 'You choose a plan. Without one, your rota stays readable and stops changing.')}</div>`, '', 'cf-container--text')}`;

const review = (stars: string, heading: string, text: string, name: string): string =>
  `<cf-card heading="${heading}" heading-level="3" meta="${name}"><cf-rating-input label="Rating" value="${stars}" readonly size="sm"></cf-rating-input><p>${text}</p></cf-card>`;
const SHOP = `${bar('Fold and Pine', ['Tents', 'Bags', 'Repairs'], '<cf-button size="sm" variant="tertiary" icon-start="cart" badge="1" href="#cart">Cart</cf-button>')}
${part(`<cf-breadcrumb><cf-breadcrumb-item href="#home">Home</cf-breadcrumb-item><cf-breadcrumb-item href="#tents">Tents</cf-breadcrumb-item><cf-breadcrumb-item>Ridge 2</cf-breadcrumb-item></cf-breadcrumb>
  <div class="cf-grid cf-grid--side-end cf-grid--loose">
    <div class="cf-stack">${picture(PEAKS, 'The tent below the ridge')}<cf-image-gallery data-inner="views" size="sm"></cf-image-gallery></div>
    <div class="cf-stack cf-stack--loose">
      <div class="cf-stack cf-stack--tight"><h1 class="cf-heading cf-heading--headline-lg">Ridge 2 tent</h1><cf-rating-input label="From 212 reviews" value="4.6" readonly></cf-rating-input><p class="cf-heading cf-heading--headline-md">$340</p><p class="cf-body-text">A tent for two that one person puts up in four minutes. It weighs 1.9 kg and stands in strong wind.</p></div>
      <cf-form><form class="cf-stack"><cf-radio-group name="color" value="green" inline data-inner="colors"></cf-radio-group><cf-number-input name="count" label="How many" value="1" min="1" width="4"></cf-number-input><cf-button full-width size="lg" type="submit" icon-start="cart">Add to cart</cf-button></form></cf-form>
      <cf-key-value-list><cf-key-value-list-row label="Delivery">Friday, November 6. Free.</cf-key-value-list-row><cf-key-value-list-row label="Returns">Within 60 days, also after a trip</cf-key-value-list-row><cf-key-value-list-row label="Repairs">Free for 5 years</cf-key-value-list-row></cf-key-value-list>
    </div>
  </div>
  <cf-tabs label="About the tent"><cf-tabs-panel label="Details"><p class="cf-body-text">Two doors, so nobody climbs over anybody. The outer tent goes up first and keeps the inside dry in rain.</p></cf-tabs-panel><cf-tabs-panel label="Sizes and weight"><cf-key-value-list variant="bordered"><cf-key-value-list-row label="Weight">1.9 kg</cf-key-value-list-row><cf-key-value-list-row label="Floor">220 by 135 cm</cf-key-value-list-row><cf-key-value-list-row label="Packed">42 by 14 cm</cf-key-value-list-row></cf-key-value-list></cf-tabs-panel><cf-tabs-panel label="Care"><p class="cf-body-text">Dry it before you store it. Wash it by hand with cold water.</p></cf-tabs-panel></cf-tabs>
  <div class="cf-stack"><h2 class="cf-heading cf-heading--headline-md">What people say</h2><div class="cf-grid cf-grid--cols-3">${review('5', 'Dry in a storm', 'Eleven hours of rain and not one drop inside.', 'Ines, 3 weeks ago')}${review('4', 'Light, a bit narrow', 'Two people fit. Two people and a dog do not.', 'Tomas, in September')}${review('5', 'Repaired for free', 'A pole broke in year four. The new one came in two days.', 'Aiko, in August')}</div></div>`)}
${foot('Fold and Pine', [
  ['Shop', ['Tents', 'Bags', 'Gift cards']],
  ['Help', ['Delivery', 'Returns', 'Repairs']],
  ['About', ['Our workshop', 'Materials', 'Contact us']],
])}`;

const fact = (name: string, heading: string, text: string): string =>
  `<div class="cf-stack cf-stack--tight">${icon(name)}<h3 class="cf-heading cf-heading--title-lg">${heading}</h3><p class="cf-body-text">${text}</p></div>`;
const STORY = `<div class="cf-band cf-band--brand cf-band--loose"><div class="cf-container cf-container--text cf-stack cf-stack--loose"><p class="cf-eyebrow-label">Hollow, the quiet kettle</p><h1 class="cf-heading cf-heading--display-lg">Boils a liter. Wakes nobody.</h1><p class="cf-lead-paragraph">Most kettles are as loud as a vacuum cleaner. Hollow is as loud as a library.</p><div class="cf-cluster"><cf-button size="lg" variant="secondary" href="#buy">Buy Hollow, $129</cf-button><a class="cf-link" href="#hear">Hear it boil</a></div></div></div>
${part(`<cf-media-player data-inner="film"></cf-media-player>`)}
${part(`<h2 class="cf-heading cf-heading--display-sm">Why it is quiet</h2><div class="cf-grid cf-grid--cols-3">${fact('volume', 'Two walls', 'The noise of the water stays between them. The outside stays cool enough to touch.')}${fact('gauge', 'Slow at the end', 'The heat drops in the last ten degrees, where other kettles are loudest.')}${fact('bell', 'No whistle', 'A light goes on when the water is ready. Turn on a soft tone if you like one.')}</div>`, 'cf-band--subtle')}
${part(`<div class="cf-grid cf-grid--side-start cf-grid--loose"><div class="cf-stack"><h2 class="cf-heading cf-heading--display-sm">Measured, one meter away</h2><p class="cf-body-text">An independent laboratory boiled one liter in each kettle.</p></div><cf-chart data-inner="noise"></cf-chart></div>`)}
${part(`<div class="cf-grid cf-grid--cols-2 cf-grid--loose">${picture(DUNES, 'The kettle in the color sand')}<div class="cf-stack"><h2 class="cf-heading cf-heading--display-sm">Hollow, $129</h2><p class="cf-lead-paragraph">In sand, slate and white. Free delivery, and 100 days to send it back.</p><div><cf-button size="lg" href="#buy">Choose your color</cf-button></div></div></div>`)}`;

const view = (src: string, alt: string) => ({ src, alt, caption: alt });
export const example: Example = {
  title: 'Product page',
  group: 'Pages',
  description:
    'The page that shows one product to someone who may buy it. The first version explains software with a picture of it, prices and questions. The second is for a shop: pictures, the price and the button come first, and details follow in `tabs`. The third tells the story of one object with a film and a measurement.',
  samples: [
    {
      name: 'Software: what it does, prices, questions',
      html: SOFTWARE,
      inner: {
        hours: {
          label: 'Shifts filled for next week',
          data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((label, i) => ({
            label,
            values: { filled: [8, 8, 7, 8, 9, 11, 6][i], open: [0, 0, 1, 0, 1, 1, 0][i] },
          })),
          series: [
            { key: 'filled', label: 'Filled', type: 'bar' },
            { key: 'open', label: 'Open', type: 'bar' },
          ],
          stacked: true,
          categoryLabel: 'Day',
        },
        free: {
          caption: 'Free days next week',
          columns: [{ label: 'Name' }, { label: 'Free' }, { label: 'Hours', numeric: true }],
          rows: [
            ['Ada', 'Mon, Tue, Fri', '24'],
            ['Ben', 'Wed to Sun', '32'],
            ['Chloe', { text: 'Not answered', tone: 'warning' }, '-'],
          ],
        },
      },
    },
    {
      name: 'A shop: pictures, price and the cart first',
      html: SHOP,
      inner: {
        views: { label: 'Pictures of the tent', pictures: [view(FIELDS, 'On a field'), view(LAKE, 'By the lake'), view(DUNES, 'In sand')] },
        colors: {
          label: 'Color',
          options: [
            { value: 'green', label: 'Green' },
            { value: 'sand', label: 'Sand' },
            { value: 'red', label: 'Red' },
          ],
        },
      },
    },
    {
      name: 'One object, told as a story with a film',
      html: STORY,
      inner: {
        film: {
          heading: 'Hollow boils a liter of water',
          headingLevel: 2,
          src: melody([262, 330, 392]),
          poster: LAKE,
          duration: '0:48',
          controls: 'simple',
        },
        noise: {
          label: 'Noise while boiling, in decibels',
          data: [
            { label: 'Hollow', value: 41 },
            { label: 'Kettle A', value: 68 },
            { label: 'Kettle B', value: 72 },
            { label: 'Kettle C', value: 77 },
          ],
          orientation: 'horizontal',
          categoryLabel: 'Kettle',
          valueLabel: 'Decibels',
        },
      },
    },
  ],
};
