import type { Example } from '../../spec-support/sample.ts';
import { frame, leadLine, middle } from './slide.ts';

interface Title {
  readonly id: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly lead: string;
  readonly end: string;
  readonly brand?: boolean;
}

const titleSlide = ({ id, eyebrow, title, lead, end, brand = false }: Title): string =>
  frame(
    { name: `aria-labelledby="${id}"`, brand },
    middle(`<p class="cf-eyebrow-label">${eyebrow}</p>
<h1 class="cf-heading cf-heading--display-lg" id="${id}">${title}</h1>
${leadLine(lead)}`),
    end,
  );

export const example: Example = {
  title: 'Title slide',
  group: 'Slides',
  description:
    'The first slide of a talk, and the slide that opens each section. It is a `band` in the shape of a slide, 16:9, with its text in the middle: an `eyebrow-label`, the title in a display size, and a lead. The line under it names the speaker and the date in `caption-text`, and a `status` pill says whether the talk is a draft. The `band` with the brand fill opens a section.',
  samples: [
    {
      name: 'The first slide, marked as final',
      html: titleSlide({
        id: 'title-first',
        eyebrow: 'Executive briefing',
        title: 'Cloud adoption at the agency',
        lead: 'The new landing zone, the business units that moved in 2026, and the decisions needed for 2027.',
        end: '<div class="cf-cluster cf-cluster--between"><p class="cf-caption-text">Alex Morgan, Platform team. November 12, 2026</p><cf-status form="pill" tone="neutral" label="Final"></cf-status></div>',
      }),
    },
    {
      name: 'The opening of a section, on the brand color',
      html: titleSlide({
        id: 'title-section',
        eyebrow: 'Section 2 of 4',
        title: 'The new landing zone',
        lead: 'How the organization, folders, shared network and VPN fit together.',
        end: '<p class="cf-caption-text">Cloud platform briefing, October 2026</p>',
        brand: true,
      }),
    },
  ],
};
