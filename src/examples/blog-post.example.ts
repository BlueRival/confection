import type { Example } from '../../spec-support/sample.ts';
import { bar, part, person, picture } from './page-parts.ts';
import { melody } from '../shared/sample-melody.ts';
import { CITY, DUNES, FIELDS, LAKE, PEAKS, TOWER } from '../shared/sample-pictures.ts';

const BAR = bar('The Slow Kitchen', ['Bread', 'Garden', 'Letters'], '<cf-button size="sm" variant="secondary" href="#follow">Follow</cf-button>');
const text = (...lines: string[]): string => lines.map((line) => `<p class="cf-paragraph">${line}</p>`).join('');
const heading = (words: string): string => `<h2 class="cf-heading cf-heading--headline-md">${words}</h2>`;
const next = (src: string, words: string, minutes: string): string =>
  `<cf-card heading="${words}" heading-level="3" href="#next" meta="${minutes}">${picture(src, '', 'slot="media" ratio="16x9"')}</cf-card>`;
const MORE = part(
  `<h2 class="cf-heading cf-heading--headline-md">Read next</h2><div class="cf-grid cf-grid--cols-3">${next(FIELDS, 'What rye wants from the soil', '6 minutes')}${next(DUNES, 'Salt, and how little you need', '4 minutes')}${next(LAKE, 'A letter from the mill', '9 minutes')}</div>`,
  'cf-band--subtle',
);

const ARTICLE = `${BAR}
${part(
  `<header class="cf-stack"><p class="cf-eyebrow-label">Bread</p><h1 class="cf-heading cf-heading--display-sm">My bread was flat for a year. It was the fridge.</h1><p class="cf-lead-paragraph">I changed the flour, the oven and the pan. Then I put a thermometer beside the dough.</p><div class="cf-cluster cf-cluster--between">${person('Nora Feld', 'October 30, 2026, 7 minutes')}<cf-button variant="tertiary" size="sm" icon-start="share">Share</cf-button></div></header>
  ${picture(FIELDS, 'A field of rye behind a red barn', 'ratio="16x9" caption="The rye comes from the field behind the mill."')}
  <article class="cf-stack">${text('For a year, every loaf I made came out like a plate. I read four books, and each of them told me to be patient, so I was patient, and I had patient plates.', 'Then a friend asked how cold my kitchen was. I did not know. I had never thought of the dough as something that could be cold.')}${heading('Eleven degrees')}${text('That was the number beside the bowl, on the shelf over the fridge vent. Yeast hardly moves at eleven degrees. My recipe said two hours. At that temperature it needed nine.')}<cf-pull-quote>The recipe was never wrong. It was written for a warmer room.</cf-pull-quote>${heading('What I do now')}<ol class="cf-ordered-list"><li>I measure the water: 27 degrees in winter, 22 in summer.</li><li>I put the bowl in the oven, switched off, with the light on.</li><li>I look at the dough, not at the clock.</li></ol>${text('The first loaf after that was so tall that it touched the top of the oven. I ate half of it standing up.')}</article>
  <hr class="cf-divider"><cf-card variant="subtle" heading="One letter a month" heading-level="2"><cf-form><form><div class="cf-cluster cf-cluster--bottom"><cf-text-input name="email" type="email" label="Email address"></cf-text-input><cf-button type="submit">Send me the letter</cf-button></div></form></cf-form></cf-card>`,
  '',
  'cf-container--text',
)}
${MORE}`;

const chapter = (id: string, words: string, body: string): string =>
  `<section id="${id}" class="cf-stack"><h2 class="cf-heading cf-heading--headline-lg">${words}</h2>${body}</section>`;
const STORY = `${picture(PEAKS, 'The ridge on the first morning', 'ratio="21x9" corners="square"')}
${part(`<header class="cf-stack"><h1 class="cf-heading cf-heading--display-lg">Nine days on the ridge</h1><p class="cf-lead-paragraph">We walked 140 km along the top of the Merrow hills, with one tent, one recorder and too much cheese.</p><p class="cf-caption-text">Words: Ines Marlow. Pictures: Tomas Berg. 14 minutes.</p></header>`, '', 'cf-container--text')}
${part(`<div class="cf-grid cf-grid--side-start cf-grid--side-narrow cf-grid--loose"><cf-in-page-navigation data-inner="contents"></cf-in-page-navigation><div class="cf-stack cf-stack--section">
  ${chapter('start', 'The start', text('The bus stops where the road stops. After that there is a gate, and a sign that says the next shop is 31 km away. We laughed at the sign. We stopped laughing at kilometer 20.') + '<cf-media-player data-inner="film"></cf-media-player>')}
  ${chapter('wind', 'The wind', text('On the third night the wind came. It has a sound that no picture shows, so here it is.') + '<cf-media-player data-inner="sound"></cf-media-player>')}
  ${chapter('height', 'Up and down', text('The third day was the hardest: 1,240 m up, and most of it before lunch.') + '<cf-chart data-inner="climb"></cf-chart>')}
  ${chapter('pictures', 'What we saw', '<cf-image-gallery data-inner="gallery"></cf-image-gallery>')}
  </div></div>`)}`;

const ask = (question: string, ...answer: string[]): string =>
  `<div class="cf-stack cf-stack--tight"><h2 class="cf-heading cf-heading--title-lg">${question}</h2>${text(...answer)}</div>`;
const INTERVIEW = `${BAR}
${part(`<div class="cf-grid cf-grid--side-start cf-grid--loose">${picture(TOWER, 'The lighthouse where Aiko Brandt lives', 'ratio="3x4"')}<div class="cf-stack cf-stack--loose"><header class="cf-stack"><p class="cf-eyebrow-label">Three questions</p><h1 class="cf-heading cf-heading--display-sm">Aiko Brandt bakes for a lighthouse</h1><p class="cf-lead-paragraph">She has one oven, one customer and a boat that comes on Thursdays.</p></header><cf-media-player data-inner="talk"></cf-media-player>
  ${ask('Who eats all that bread?', 'I do. And the keeper of the next lighthouse, who rows over on Sundays when the sea lets him.')}
  ${ask('What happens when the boat does not come?', 'Then I have flour for eleven days. After that I have opinions about oats.')}
  ${ask('What would you tell someone who starts today?', 'Bake the same loaf twenty times. Change one thing each time and write it down. You learn more from one loaf than from twenty recipes.')}</div></div>`)}
${MORE}`;

const view = (src: string, alt: string) => ({ src, alt, caption: alt });
export const example: Example = {
  title: 'Blog post',
  group: 'Pages',
  description:
    'A text by a person, to read from the top to the end. The first version is an article in one column. The second is a long story in chapters with a film, a sound, a `chart` and a gallery, and a menu of the chapters beside it. The third is an interview that can also be heard.',
  samples: [
    { name: 'An article to read', html: ARTICLE },
    {
      name: 'A story with film, sound, a chart and pictures',
      html: STORY,
      inner: {
        contents: {
          heading: 'In this story',
          current: 'start',
          items: [
            { href: '#start', label: 'The start' },
            { href: '#wind', label: 'The wind' },
            { href: '#height', label: 'Up and down' },
            { href: '#pictures', label: 'What we saw' },
          ],
        },
        film: { heading: 'The first kilometer', src: melody([262, 330, 392]), poster: FIELDS, duration: '1:12', controls: 'simple' },
        sound: { kind: 'audio', heading: 'Wind at the pass, 2 a.m.', src: melody([262, 294, 330]), duration: '0:42', controls: 'simple' },
        climb: {
          label: 'Meters climbed each day',
          type: 'area',
          categoryLabel: 'Day',
          valueLabel: 'Meters',
          data: [420, 780, 1240, 310, 660, 890, 240, 710, 120].map((value, i) => ({ label: `Day ${i + 1}`, value })),
        },
        gallery: {
          label: 'Pictures of the walk',
          captions: true,
          pictures: [view(LAKE, 'The lake on day five'), view(PEAKS, 'Snow in June'), view(FIELDS, 'Down again'), view(CITY, 'Home')],
        },
      },
    },
    {
      name: 'An interview to read or to hear',
      html: INTERVIEW,
      inner: { talk: { kind: 'audio', heading: 'Listen to the talk', src: melody([330, 294, 262]), duration: '18:20', controls: 'simple' } },
    },
  ],
};
