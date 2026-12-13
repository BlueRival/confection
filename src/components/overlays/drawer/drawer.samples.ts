import type { Sample } from '../../../../spec-support/sample.ts';

const BODY = '<p class="bx-paragraph bx-body-text">Storage bucket storefront-exports allows public access. Remove public access or record an exception with the Records team security officer.</p>';

export const samples: readonly Sample[] = [
  { name: 'Open, with actions', tag: 'bx-drawer', settings: { open: true, heading: 'Finding 2026-0412' }, html: `${BODY}<bx-button slot="footer" variant="tertiary">Cancel</bx-button><bx-button slot="footer" icon-start="document">Record exception</bx-button>` },
  { name: 'Open at the start, small', tag: 'bx-drawer', settings: { open: true, heading: 'Filter findings', placement: 'start', size: 'sm' }, html: '<div class="bx-stack"><p class="bx-paragraph bx-body-text">Choose the severity of the findings to show.</p></div><bx-button slot="footer" variant="tertiary">Cancel</bx-button><bx-button slot="footer">Apply filters</bx-button>' },
  { name: 'Open, large, persistent, no actions', tag: 'bx-drawer', settings: { open: true, heading: 'About this project', size: 'lg', persistent: true }, html: '<p class="bx-paragraph bx-body-text">storefront-prod belongs to the Records team. The platform team manages its network and policies. A click outside this drawer does not close it.</p>' },
];
