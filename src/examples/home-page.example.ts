import type { Example } from '../../spec-support/sample.ts';
import { bar, foot, icon, part, picture } from './page-parts.ts';
import { CITY, DUNES, FIELDS, LAKE, PEAKS, TOWER } from '../shared/sample-pictures.ts';

const service = (symbol: string, heading: string, text: string): string =>
  `<cf-card heading="${heading}" heading-level="3" href="#services" cue="Read more">${icon(symbol)}<p>${text}</p></cf-card>`;
const COMPANY = `${bar('Quillan Freight', ['Services', 'Industries', 'About us', 'Careers'], '<cf-button size="sm" href="#contact">Contact us</cf-button>')}
${part(
  `<div class="cf-grid cf-grid--cols-2 cf-grid--loose">
    <div class="cf-stack cf-stack--loose">
      <div class="cf-stack">
        <h1 class="cf-heading cf-heading--display-md">Freight that arrives when you said it would</h1>
        <p class="cf-lead-paragraph">Quillan Freight moves goods for 2,400 manufacturers by road, rail and sea. One team plans the whole route and answers the phone.</p>
      </div>
      <div class="cf-cluster"><cf-button size="lg" variant="secondary" href="#quote">Get a quote</cf-button><a class="cf-link" href="#track">Track a shipment</a></div>
    </div>
    ${picture(LAKE, 'A cargo boat on a lake at sunset')}
  </div>`,
  'cf-band--brand',
)}
${part(`<div class="cf-stack cf-stack--tight"><h2 class="cf-heading cf-heading--headline-lg">What we do</h2><p class="cf-lead-paragraph">Use one service, or let us run all of your transport.</p></div>
  <div class="cf-grid cf-grid--cols-3">
    ${service('truck', 'Road freight', 'Full and shared loads across the continent, with a driver you can reach.')}
    ${service('package', 'Warehousing', 'Eleven warehouses that store, pack and ship your orders the same day.')}
    ${service('shield-check', 'Customs', 'We prepare every form and stay on the line until the goods are released.')}
  </div>`)}
${part(`<cf-metric-strip data-inner="figures"></cf-metric-strip>`, 'cf-band--subtle')}
${part(`<div class="cf-grid cf-grid--cols-2 cf-grid--loose">
    ${picture(CITY, 'The Quillan Freight office at night')}
    <div class="cf-stack">
      <h2 class="cf-heading cf-heading--headline-lg">A family company since 1962</h2>
      <p class="cf-body-text">Rosa Quillan started with one truck and a promise: call the customer before the customer calls you. Her granddaughter runs the company today, with 1,900 people in 14 countries, and the promise has not changed.</p>
      <a class="cf-link" href="#about">Read our story</a>
    </div>
  </div>
  <cf-pull-quote centered name="Dana Whitfield" detail="Head of supply, a maker of kitchens">We moved four factories to Quillan in one spring. Nobody on the shop floor noticed, and that was the point.</cf-pull-quote>`)}
${part('<div class="cf-stack"><h2 class="cf-heading cf-heading--headline-lg">Tell us what you need to move</h2><p class="cf-lead-paragraph">You get a price and a named contact within one working day.</p><div><cf-button size="lg" variant="secondary" href="#quote">Get a quote</cf-button></div></div>', 'cf-band--brand')}
${foot('Quillan Freight', [
  ['Services', ['Road freight', 'Warehousing', 'Customs']],
  ['Company', ['About us', 'Careers', 'Press']],
  ['Help', ['Contact us', 'Track a shipment', 'Claims']],
])}`;

const way = (symbol: string, heading: string, text: string, button: string): string =>
  `<cf-card variant="subtle" heading="${heading}" heading-level="3">${icon(symbol)}<p>${text}</p><cf-button slot="footer" variant="secondary" href="#help">${button}</cf-button></cf-card>`;
const visit = (date: string, heading: string, place: string): string =>
  `<cf-key-value-list-row label="${date}"><div class="cf-cluster cf-cluster--between"><div><strong>${heading}</strong><p class="cf-caption-text">${place}</p></div><a class="cf-link" href="#join">Join</a></div></cf-key-value-list-row>`;
const CHARITY = `${bar('Merrow Rivers Trust', ['Our work', 'Visit', 'News'], '<cf-button size="sm" icon-start="heart" href="#give">Give</cf-button>', '')}
${picture(PEAKS, 'Mountains above a green river valley', 'ratio="21x9" corners="square"')}
${part(
  `<h1 class="cf-heading cf-heading--display-lg">Clean rivers, for everyone who lives by one</h1>
  <p class="cf-lead-paragraph">Merrow Rivers Trust is a charity. With 6,000 volunteers we have brought back 310 miles of river since 1998, and fish have returned to 41 of them.</p>
  <div class="cf-cluster"><cf-button size="lg" icon-start="heart" href="#give">Give to the trust</cf-button><cf-button size="lg" variant="secondary" href="#volunteer">Become a volunteer</cf-button></div>`,
  '',
  'cf-container--text',
)}
${part(`<h2 class="cf-heading cf-heading--headline-lg">Three ways to help</h2>
  <div class="cf-grid cf-grid--cols-3">
    ${way('users', 'Give a morning', 'Join a clean-up near you. Boots, gloves and lunch are there.', 'Find a clean-up')}
    ${way('map', 'Test your river', 'We send a free kit. You take one sample a month and post it back.', 'Ask for a kit')}
    ${way('gift', 'Give money', '$20 plants ten trees on a bare bank. They hold the soil for a lifetime.', 'Choose an amount')}
  </div>`)}
${part(
  `<div class="cf-grid cf-grid--cols-2 cf-grid--loose">
    <div class="cf-stack"><h2 class="cf-heading cf-heading--headline-lg">Where your money goes</h2><p class="cf-body-text">An independent accountant checks our books each year, and we print the whole report.</p><a class="cf-link" href="#report">Read the report for 2025</a></div>
    <cf-proportion-bar data-inner="money"></cf-proportion-bar>
  </div>`,
  'cf-band--subtle',
)}
${part(`<h2 class="cf-heading cf-heading--headline-lg">Come and see</h2><cf-key-value-list variant="bordered">${visit('November 14', 'Clean-up at Alder Weir', 'Alder Weir car park, 9 a.m.')}${visit('November 21', 'Otter walk for families', 'The old mill, 7 a.m.')}${visit('December 5', 'Open day at the fish ladder', 'Lower Merrow lock, 10 a.m.')}</cf-key-value-list>`)}
${foot('Merrow Rivers Trust', [
  ['Our work', ['Rivers', 'Schools', 'Research']],
  ['Take part', ['Volunteer', 'Give', 'Events']],
  ['The trust', ['People', 'Reports', 'Contact us']],
])}`;

const work = (src: string, heading: string, text: string): string =>
  `<cf-card heading="${heading}" heading-level="3" href="#work" meta="${text}">${picture(src, '', `slot="media" ratio="${src === TOWER ? '3x4' : '4x3'}"`)}</cf-card>`;
const STUDIO = `${bar('Osprey Lane', ['Work', 'Studio', 'Contact'], '', '')}
${part(`<h1 class="cf-heading cf-heading--display-lg">We design buildings that people keep.</h1>
  <div class="cf-grid cf-grid--side-end"><p class="cf-lead-paragraph">Osprey Lane is an architecture studio of 18 people. We design homes, schools and libraries, and we stay on site until the last door closes well.</p><div><a class="cf-link" href="#studio">About the studio</a></div></div>`)}
${part(`<cf-masonry column-width="lg">${work(TOWER, 'Harbor light', 'Visitor center, 2026')}${work(FIELDS, 'The long barn', 'Family home, 2025')}${work(CITY, 'Night library', 'City library, 2025')}${work(DUNES, 'Sand school', 'Primary school, 2024')}${work(LAKE, 'Boat house', 'Rowing club, 2023')}</cf-masonry>`)}
${part(
  `<div class="cf-grid cf-grid--side-start cf-grid--loose"><h2 class="cf-heading cf-heading--headline-lg">How we work</h2>
  <cf-process-list data-inner="steps"></cf-process-list></div>`,
  'cf-band--subtle',
)}
${part(`<h2 class="cf-heading cf-heading--display-sm">Do you have a place in mind?</h2><p class="cf-lead-paragraph">Write to <a class="cf-link" href="#mail">studio@example.test</a> or call 555 0142.</p>`)}`;

export const example: Example = {
  title: 'Home page',
  group: 'Pages',
  description:
    'The page that introduces a company, a charity or a studio to someone who does not know it. It says who they are and what they do, shows a picture of it, proves it with a few figures or finished work, and offers one way to start. Each part is a `band` across the whole width with a `container` inside. The first version gives an overview, the second starts with the mission, and the third lets the work speak.',
  samples: [
    {
      name: 'A company: what it does, its size, its story',
      html: COMPANY,
      inner: {
        figures: {
          period: 'Quillan Freight in 2026',
          items: [
            { label: 'Shipments a year', value: '1.8M' },
            { label: 'On time', value: '98.6%' },
            { label: 'Countries', value: '14' },
            { label: 'Warehouses', value: '11' },
          ],
        },
      },
    },
    {
      name: 'A charity: the mission first, then ways to help',
      html: CHARITY,
      inner: {
        money: {
          label: 'Where $10 goes',
          format: 'currency',
          data: [
            { label: 'River work', value: 7.4 },
            { label: 'Schools', value: 1.6 },
            { label: 'Running the trust', value: 1 },
          ],
          categoryLabel: 'Use',
          valueLabel: 'Of each $10',
          summary: '$7.40 of each $10 pays for work on rivers.',
        },
      },
    },
    {
      name: 'A studio: one sentence, then the work itself',
      html: STUDIO,
      inner: {
        steps: {
          steps: [
            { heading: 'Listen', detail: 'Two visits to the place, with everyone who will use it.' },
            { heading: 'Draw', detail: 'Three designs in six weeks. You choose one.' },
            { heading: 'Build', detail: 'One of us is on site every week.' },
          ],
        },
      },
    },
  ],
};
