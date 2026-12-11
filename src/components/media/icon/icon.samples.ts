import type { Sample } from '../../../../spec-support/sample.ts';

const CHECK = 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.5 14.5-4-4 1.4-1.4 2.6 2.6 5.6-5.6 1.4 1.4z';
const WARNING = 'M12 2 1 21h22L12 2zm1 14h-2v-2h2v2zm0-4h-2V8h2v4z';
const INFO = 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z';

const icon = (path: string, classes = ''): string => `<svg class="bx-icon${classes}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${path}" fill="currentColor"/></svg>`;
const line = (path: string, classes: string, text: string): string => `<p class="bx-cluster bx-cluster--tight">${icon(path, classes)}<span>${text}</span></p>`;

export const samples: readonly Sample[] = [
  { name: 'Sizes', html: `<div class="bx-stack bx-stack--tight">${line(INFO, ' bx-icon--sm', 'Size sm: 1em')}${line(INFO, '', 'Size md: 1.25em (default)')}${line(INFO, ' bx-icon--lg', 'Size lg: 1.5em')}${line(INFO, ' bx-icon--xl', 'Size xl: 2em')}</div>` },
  { name: 'Status colors', html: `<div class="bx-stack bx-stack--tight">${line(CHECK, ' bx-icon--lg bx-icon--success', 'Healthy')}${line(WARNING, ' bx-icon--lg bx-icon--warning', 'Certificate expires soon')}${line(WARNING, ' bx-icon--lg bx-icon--error', 'Deployment failed')}${line(INFO, ' bx-icon--lg bx-icon--info', 'Maintenance on November 7')}</div>` },
  { name: 'Brand color, and one with a name for assistive technology', html: `<div class="bx-stack bx-stack--tight">${line(CHECK, ' bx-icon--lg bx-icon--brand', 'Protected by the network')}<p class="bx-cluster bx-cluster--tight"><svg class="bx-icon bx-icon--lg bx-icon--error" viewBox="0 0 24 24" role="img" aria-label="Deployment failed"><path d="${WARNING}" fill="currentColor"/></svg><span>storefront-prod</span></p></div>` },
];
