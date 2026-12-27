import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Link in a line of text', tag: 'cf-link', settings: { href: '#cost-report' }, html: 'Read the October cost report' },
  {
    name: 'Link to another site, on a line of its own',
    tag: 'cf-link',
    settings: { href: '#guide', external: true, variant: 'standalone' },
    html: 'Open the security guide',
  },
  {
    name: 'Link past the menu, hidden until the Tab key reaches it',
    html: `<cf-link variant="skip" href="#content"></cf-link>
<nav aria-label="Reports"><a href="#costs">Costs</a> <a href="#findings">Findings</a> <a href="#audits">Audits</a></nav>
<div id="content"><p>Click here, then press Shift and Tab until the link shows above the menu. Press Enter, and the focus comes back to this text.</p></div>`,
  },
];
