import type { Example } from '../../spec-support/sample.ts';

export const example: Example = {
  title: 'Handling level',
  group: 'Documents',
  description:
    'The handling level of a page, a report or an export, in words and with a lock. It is a `tag` with the icon `lock`; the setting `solid` makes the stricter level stand out. The handling instruction is a line of text beside it.',
  samples: [
    {
      name: 'Confidential',
      html: `<cf-tag icon-name="lock" label="Confidential"></cf-tag>`,
    },
    {
      name: 'Restricted, with the handling instruction',
      html: `<p class="cf-cluster cf-cluster--tight">
  <cf-tag icon-name="lock" solid label="Restricted"></cf-tag>
  <span class="cf-caption-text">Do not forward. For the finance committee only.</span>
</p>`,
    },
    {
      name: 'Above a report',
      html: `<div class="cf-stack">
  <cf-tag icon-name="lock" label="Confidential"></cf-tag>
  <h2 class="cf-section-heading">Quarterly access review</h2>
  <p>14 accounts kept access they no longer need. The owners of the systems removed 11 of them in October.</p>
</div>`,
    },
  ],
};
