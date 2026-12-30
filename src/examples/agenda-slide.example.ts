import type { Example } from '../../spec-support/sample.ts';
import { slide } from './slide.ts';

const PARTS = [
  ['Where cloud adoption stands', '10 min'],
  ['The new landing zone', '10 min'],
  ['Migration plan for the storefront', '15 min'],
  ['Decisions needed', '10 min'],
] as const;

const agenda = (id: string, page: number, current = 0): string => {
  const rows = PARTS.map(([title, time], index) => {
    const isCurrent = index + 1 === current;
    const label = isCurrent ? '<span class="cf-agenda-item__current-label">Current section</span>' : '';
    return `<li class="cf-agenda-item"${isCurrent ? ' aria-current="step"' : ''}>
    <span class="cf-agenda-item__number">${index + 1}</span>
    <div class="cf-agenda-item__body"><span class="cf-agenda-item__title">${title}</span>${label}</div>
    <span class="cf-agenda-item__duration">${time}</span>
  </li>`;
  });
  const body = `<ol class="cf-ordered-list cf-ordered-list--plain">
  ${rows.join('\n  ')}
</ol>
<cf-callout variant="neutral" plain>Decision needed: approve the migration budget for 2027, $1,250,000.</cf-callout>`;
  return slide({ id, title: 'Agenda', page, body });
};

export const example: Example = {
  title: 'Agenda slide',
  group: 'Slides',
  description:
    'The parts of a talk in order, each with its time, and what the talk is for. It is a `slide-frame` with an `ordered-list` of `agenda-item` rows and a plain `callout` with the decision. Show it again between two parts with the current row marked.',
  samples: [
    { name: 'Before the first part', html: agenda('agenda-start', 2) },
    { name: 'Between two parts, with the current one marked', html: agenda('agenda-second', 6, 2) },
  ],
};
