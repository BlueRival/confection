import type { Sample } from '../../../../spec-support/sample.ts';

const ref = (n: number): string => `<cf-footnote-ref id="ref-${n}" note="note-${n}">${n}</cf-footnote-ref>`;
const item = (n: number, text: string): string => `<cf-footnote-item id="note-${n}" reference="ref-${n}">${text}</cf-footnote-item>`;

export const samples: readonly Sample[] = [
  { name: 'Notes with the default heading level', tag: 'cf-footnote', settings: { heading: 'Notes' }, html: item(1, 'Figures are rounded to the nearest percent.') + item(2, 'Measured in October 2026.') },
  { name: 'Notes with a link, level three', tag: 'cf-footnote', settings: { heading: 'References', headingLevel: 3 }, html: item(1, 'See the <a href="#plan">migration plan</a>.') + item(2, 'Reviewed by the Records team.') + item(3, 'Budget figures are monthly.') },
  { name: 'A reference inside a sentence', html: '<p>Spending fell 12 percent in October 2026.' + ref(1) + '</p>' },
];
