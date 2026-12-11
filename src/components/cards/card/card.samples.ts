import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Outlined, with a heading and text', tag: 'bx-card', settings: { eyebrow: 'Guide', heading: 'Request a new project', meta: 'Updated October 28, 2026' }, html: '<p>Fill in the request form. The platform team reviews each request within two working days.</p>' },
  {
    name: 'Accent, with a footer',
    tag: 'bx-card',
    settings: { variant: 'accent', eyebrow: 'Featured', heading: 'The landing zone reaches 19 teams', headingLevel: 2 },
    html: '<p>Nineteen teams now run their workloads in the shared landing zone.</p><span slot="footer">Published October 2026</span>',
  },
  {
    name: 'Elevated, horizontal, with media',
    tag: 'bx-card',
    settings: { variant: 'elevated', horizontal: true, heading: 'Cost report for October' },
    html: '<div slot="media" style="min-block-size: 6rem; min-inline-size: 8rem; background: var(--bx-color-background-subtle)"></div><p>Spending stayed under the monthly budget.</p>',
  },
];
