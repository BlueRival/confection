import type { Example } from '../../spec-support/sample.ts';
import { bar, icon, part, person, picture } from './page-parts.ts';
import { DUNES, LAKE } from '../shared/sample-pictures.ts';

const point = (name: string, heading: string, text: string): string =>
  `<div class="cf-cluster cf-cluster--nowrap">${icon(name)}<div><strong>${heading}</strong><p class="cf-body-text">${text}</p></div></div>`;
const FORM = `${bar('Alder Dental', [], '<span class="cf-caption-text">Call 555 0118</span>')}
${part(
  `<div class="cf-grid cf-grid--cols-2 cf-grid--loose"><div class="cf-stack cf-stack--loose"><div class="cf-stack"><h1 class="cf-heading cf-heading--display-sm">A dentist who sees you this week</h1><p class="cf-lead-paragraph">New patients get a first visit within three days. We tell you the price before we start.</p></div>
    ${point('clock', 'Open until 8 p.m.', 'And on Saturdays, so you do not miss work.')}${point('wallet', 'One price', 'The price we name is the price you pay.')}${point('heart', 'Afraid of dentists?', 'Say so in the form. We plan twice the time.')}</div>
    <cf-card variant="elevated" heading="Ask for a visit" heading-level="2"><cf-form><form class="cf-stack"><cf-text-input name="name" label="Your name" autocomplete="name"></cf-text-input><cf-text-input name="phone" type="tel" label="Phone number" hint="We call you once, to agree on a time."></cf-text-input><cf-radio-group name="when" inline data-inner="when"></cf-radio-group><cf-button full-width size="lg" type="submit">Ask for a visit</cf-button></form></cf-form></cf-card></div>`,
  'cf-band--subtle',
)}
${part('<cf-pull-quote centered name="Jonas" detail="Patient since 2024">I had not been to a dentist in nine years. They did not say one word about it.</cf-pull-quote>', '', 'cf-container--text')}`;

const talk = (time: string, heading: string, name: string, role: string): string =>
  `<cf-key-value-list-row label="${time}"><div class="cf-stack cf-stack--tight"><strong class="cf-heading cf-heading--title-md">${heading}</strong>${person(name, role)}</div></cf-key-value-list-row>`;
const EVENT = `<div class="cf-band cf-band--brand cf-band--loose"><div class="cf-container cf-stack cf-stack--loose"><p class="cf-eyebrow-label">March 12, 2027, Old Harbor Hall</p><h1 class="cf-heading cf-heading--display-lg">One day about bridges</h1><p class="cf-lead-paragraph">Six people who build, repair and paint bridges tell what went wrong, and what they changed.</p><div class="cf-cluster"><cf-button size="lg" variant="secondary" href="#seat">Reserve a seat, $90</cf-button><span>42 of 300 seats left</span></div></div></div>
${part(`<div class="cf-grid cf-grid--side-end cf-grid--loose"><div class="cf-stack"><h2 class="cf-heading cf-heading--headline-lg">The day</h2><cf-key-value-list variant="bordered">${talk('9:00', 'The crack nobody drew', 'Ingrid Vale', 'Inspector of 212 bridges')}${talk('10:30', 'Paint is a structure', 'Samuel Oduya', 'Painter, 31 years on cables')}${talk('13:00', 'Moving a bridge by night', 'Mei Tanaka', 'Site manager')}${talk('15:00', 'Questions from the room', 'All speakers', 'With coffee')}</cf-key-value-list></div>
  <div class="cf-stack">${picture(LAKE, 'The hall stands at the harbor')}<h2 class="cf-heading cf-heading--title-lg">How to get there</h2><p class="cf-body-text">Old Harbor Hall, 4 Pier Road. The tram stops at the door. Lunch is part of the ticket.</p><a class="cf-link" href="#map">Show it on a map</a></div></div>`)}
${part('<h2 class="cf-heading cf-heading--headline-lg">Reserve a seat</h2><cf-form><form class="cf-stack"><cf-text-input name="email" type="email" label="Email address" hint="The ticket goes there."></cf-text-input><div><cf-button type="submit" size="lg">Continue to payment</cf-button></div></form></cf-form>', 'cf-band--subtle', 'cf-container--text')}`;

const SOON = `<div class="cf-band cf-band--loose"><div class="cf-container cf-container--text cf-stack cf-stack--section"><strong class="cf-heading cf-heading--title-lg">Tidemark</strong>
  <div class="cf-stack cf-stack--loose"><div class="cf-stack"><h1 class="cf-heading cf-heading--display-md">Know when the beach is empty</h1><p class="cf-lead-paragraph">Tidemark shows how full each beach near you is, now and in three hours. It opens on May 1, 2027.</p></div>
  <cf-form><form><div class="cf-cluster cf-cluster--bottom"><cf-text-input name="email" type="email" label="Email address"></cf-text-input><cf-button type="submit">Tell me when it opens</cf-button></div></form></cf-form><p class="cf-caption-text">One message on May 1, and no other. 3,180 people are on the list.</p></div>
  ${picture(DUNES, 'An empty beach with dunes in the morning', 'ratio="16x9"')}</div></div>`;

export const example: Example = {
  title: 'Landing page',
  group: 'Pages',
  description:
    'The page that an advertisement or a message leads to. It has one promise and one thing to do, and nothing that leads away. The first version puts a short `form` beside the promise. The second sells seats for an event: the date, the program, the place. The third collects addresses before a product opens.',
  samples: [
    {
      name: 'One form beside the promise',
      html: FORM,
      inner: {
        when: {
          label: 'When does it suit you?',
          options: [
            { value: 'morning', label: 'Morning' },
            { value: 'afternoon', label: 'Afternoon' },
            { value: 'evening', label: 'Evening' },
          ],
        },
      },
    },
    { name: 'An event: the date, the program, a seat', html: EVENT },
    { name: 'Before the opening: one sentence, one field', html: SOON },
  ],
};
