import type { Sample } from '../../../../spec-support/sample.ts';

const signer = (settings: string, content = ''): string => `<cf-signature-block-signer ${settings}>${content}</cf-signature-block-signer>`;

const TORRES = 'name="Maria Torres" job-title="Chief Technology Officer" organization="Records office"';
const WHITFIELD = 'name="James Whitfield" job-title="Chief Information Security Officer" organization="Records office"';
const RAMAN = 'name="Priya Raman" job-title="Director" organization="Parks department"';
const PICTURE =
  '<svg width="150" height="48" viewBox="0 0 150 48" role="img" aria-label="Signature of Maria Torres"><path d="M4 38C14 6 22 4 24 34C32 8 40 6 40 32C46 20 54 20 54 30C60 34 64 20 70 24C74 34 84 30 88 20M84 8C92 4 118 4 128 8M106 6C100 22 98 32 104 40C116 26 132 20 146 28" style="fill: none; stroke: var(--cf-color-text-primary); stroke-width: 2; stroke-linecap: round"></path></svg>';

export const samples: readonly Sample[] = [
  {
    name: 'Signed online: two people approved, and one has not yet',
    tag: 'cf-signature-block',
    settings: { signing: 'online', closing: 'Approved by', lines: true },
    html: signer(`${TORRES} date="2026-10-30T14:05"`) + signer(`${WHITFIELD} date="2026-11-02T09:30"`) + signer(RAMAN),
  },
  {
    name: 'Signed by hand: a letter with a picture of the signature, and lines on paper to sign and date',
    html: `<div class="cf-stack cf-stack--loose"><cf-signature-block closing="Sincerely,">${signer(TORRES, PICTURE)}</cf-signature-block>
<hr class="cf-divider">
<cf-signature-block lines>${signer(WHITFIELD)}${signer(RAMAN)}</cf-signature-block></div>`,
  },
  {
    name: 'Signed with a typed name',
    html: `<cf-signature-block signing="typed" lines closing="Agreed by">${signer(`${TORRES} date="2026-10-30"`)}${signer(RAMAN)}</cf-signature-block>`,
  },
];
