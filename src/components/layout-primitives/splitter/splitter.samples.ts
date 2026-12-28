import type { Sample } from '../../../../spec-support/sample.ts';

const list = (slot: string, title: string, items: readonly string[]): string =>
  `<div slot="${slot}" class="cf-stack"><h3 class="cf-heading cf-heading--title-md">${title}</h3><ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul></div>`;
const text = (slot: string, title: string, words: string): string =>
  `<div slot="${slot}" class="cf-stack"><h3 class="cf-heading cf-heading--title-md">${title}</h3><p>${words}</p></div>`;

const TOPICS = ['Moving to a new address', 'Changing a delivery date', 'Returning an item', 'Paying in parts'];
const MOVING =
  'Tell us your new address at least 3 days before the next delivery. Orders that have left the warehouse go to the address that was on them when they left.';
const NOTE = 'The customer called about two boxes that arrived open. Both were replaced the same day, and the carrier has the pictures.';
const HISTORY = ['Replacement sent, 14 May', 'Pictures received, 14 May', 'Call from the customer, 13 May'];

export const samples: readonly Sample[] = [
  {
    name: 'Side by side',
    tag: 'cf-splitter',
    settings: { size: 35, label: 'Resize the list of topics' },
    html: list('start', 'Topics', TOPICS) + text('end', 'Moving to a new address', MOVING),
  },
  {
    name: 'One above the other',
    tag: 'cf-splitter',
    settings: { orientation: 'vertical', size: 40, label: 'Resize the note' },
    html: text('start', 'Note', NOTE) + list('end', 'History', HISTORY),
  },
  {
    name: 'Three areas, with a splitter in a pane',
    tag: 'cf-splitter',
    settings: { size: 30, min: 25, max: 50, label: 'Resize the list of topics' },
    html: `${list('start', 'Topics', TOPICS)}<cf-splitter slot="end" orientation="vertical" size="55" label="Resize the note">${text('start', 'Note', NOTE)}${list('end', 'History', HISTORY)}</cf-splitter>`,
  },
];
