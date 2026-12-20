import type { Sample } from '../../../../spec-support/sample.ts';

const ref = (n: number): string => `<cf-footnote-ref id="ref-${n}" note="note-${n}">${n}</cf-footnote-ref>`;
const item = (text: string): string => `<cf-footnote-item>${text}</cf-footnote-item>`;
const linked = (n: number, text: string): string => `<cf-footnote-item id="note-${n}" reference="ref-${n}">${text}</cf-footnote-item>`;

export const samples: readonly Sample[] = [
  {
    name: 'Notes with the default heading level',
    tag: 'cf-footnote',
    settings: { heading: 'Notes' },
    html: item('Figures are rounded to the nearest percent.') + item('Measured in October 2026.'),
  },
  {
    name: 'Notes with a link, level three',
    tag: 'cf-footnote',
    settings: { heading: 'References', headingLevel: 3 },
    html: item('See the <a href="#plan">migration plan</a>.') + item('Reviewed by the Records team.') + item('Budget figures are monthly.'),
  },
  {
    name: 'References in a sentence, with the notes they lead to',
    html: `<div class="cf-stack"><p>Spending fell 12 percent${ref(1)} in October 2026${ref(2)}.</p><cf-footnote heading="Notes">${linked(1, 'Compared with September 2026.')}${linked(2, 'Budget figures are monthly.')}</cf-footnote></div>`,
  },
];
