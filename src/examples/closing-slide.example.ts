import type { Example } from '../../spec-support/sample.ts';
import { slide } from './slide.ts';

const step = ([what, owner, date]: readonly [string, string, string]): string =>
  `<cf-card heading="${what}"><cf-key-value-list><cf-key-value-list-row label="Owner">${owner}</cf-key-value-list-row><cf-key-value-list-row label="Date">${date}</cf-key-value-list-row></cf-key-value-list></cf-card>`;

export const example: Example = {
  title: 'Closing slide',
  group: 'Slides',
  description:
    'The last slide of a talk: what to remember and who does what next. It is a `slide-frame` with a `grid` of two columns. The first holds the takeaways as an `unordered-list` under an `eyebrow-label`. The second holds the next steps, each a `card` with a `key-value-list` of its owner and its date. The title is the decision the talk asks for.',
  samples: [
    {
      name: 'Takeaways and next steps',
      html: slide({
        id: 'closing-plan',
        title: 'Approve the 2027 migration plan for 3 more business units',
        page: 18,
        body: `<div class="cf-grid cf-grid--cols-2">
  <section class="cf-stack">
    <p class="cf-eyebrow-label">Takeaways</p>
    <cf-unordered-list>
      <li>47 workloads run in production in the landing zone.</li>
      <li>7 of 19 business units have moved a system.</li>
      <li>Spend is at 88 percent of the annual budget.</li>
    </cf-unordered-list>
  </section>
  <section class="cf-stack">
    <p class="cf-eyebrow-label">Next steps</p>
    ${step(['Sign the records team cutover plan', 'Records team director', 'November 20, 2026'])}
    ${step(['Close the 4 critical findings', 'Platform team', 'December 4, 2026'])}
  </section>
</div>`,
      }),
    },
    {
      name: 'Questions and a contact',
      html: `<section class="cf-slide-frame" aria-labelledby="closing-questions">
  <header class="cf-slide-frame__header cf-slide-frame__header--centered">
    <h2 class="cf-slide-frame__title cf-slide-frame__title--display-sm" id="closing-questions">Questions</h2>
    <p class="cf-slide-frame__lead">Alex Morgan, Platform team. platform@example.test</p>
  </header>
</section>`,
    },
  ],
};
