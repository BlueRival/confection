import type { Example } from '../../spec-support/sample.ts';

const HEAD = `<header class="cf-stack">
  <div class="cf-cluster cf-cluster--between">
    <svg width="48" height="48" viewBox="0 0 48 48" role="img" aria-label="Records office">
      <rect width="48" height="48" rx="10" style="fill: var(--cf-color-dataviz-categorical-1)"></rect>
      <circle cx="24" cy="24" r="11" style="fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5"></circle>
      <circle cx="24" cy="24" r="3" style="fill: var(--cf-color-text-on-brand)"></circle>
    </svg>
    <address class="cf-caption-text">
      <strong>Records office</strong><br />
      100 Example Avenue<br />
      Exampleville, CO 80000<br />
      records.example
    </address>
  </div>
  <hr class="cf-divider" />
</header>`;

export const example: Example = {
  title: 'Letterhead',
  group: 'Documents',
  description:
    'The top of the first page of a letter: the logo of the sender on the left, the name and address on the right, and a line under them. It is a `cluster` with an `address` in `caption-text`, and a `divider`. Put your own logo in place of the drawing.',
  samples: [
    { name: 'Letterhead', html: HEAD },
    {
      name: 'On the first page of a letter',
      html: `<div class="cf-document-page__canvas"><section class="cf-document-page" aria-label="Letter"><div class="cf-document-page__body">${HEAD}
        <p class="cf-paragraph">November 2, 2026</p>
        <address class="cf-body-text" style="min-block-size: 6em">
          Ms. Priya Raman, Director<br />
          Parks department<br />
          200 Sample Street<br />
          Exampleville, CO 80001
        </address>
        <p class="cf-paragraph"><strong>Re: Approval of project parks-portal-prod</strong></p>
        <p class="cf-paragraph">Dear Ms. Raman:</p>
        <p class="cf-paragraph">The Records office approved your request for the project parks-portal-prod on November 2, 2026. The platform team will create the project by November 9, 2026.</p>
      </div></section></div>`,
    },
  ],
};
