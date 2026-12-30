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
    const mark = isCurrent ? ' <cf-status form="pill" tone="info" label="Current section"></cf-status>' : '';
    return `<li${isCurrent ? ' aria-current="step"' : ''}><div class="cf-cluster cf-cluster--between"><span>${isCurrent ? `<strong>${title}</strong>` : title}${mark}</span><span class="cf-caption-text">${time}</span></div></li>`;
  });
  const body = `<cf-ordered-list variant="spaced">
  ${rows.join('\n  ')}
</cf-ordered-list>
<cf-callout variant="neutral" plain>Decision needed: approve the migration budget for 2027, $1,250,000.</cf-callout>`;
  return slide({ id, title: 'Agenda', page, body });
};

export const example: Example = {
  title: 'Agenda slide',
  group: 'Slides',
  description:
    'The parts of a talk in order, each with its time, and what the talk is for. It is a `slide-frame` with an `ordered-list`, where each row is a `cluster` of the title and its time, and a plain `callout` with the decision. The current part carries a `status` pill. Show it again between two parts with the current row marked.',
  samples: [
    { name: 'Before the first part', html: agenda('agenda-start', 2) },
    { name: 'Between two parts, with the current one marked', html: agenda('agenda-second', 6, 2) },
  ],
};
