import type { Sample } from '../../../../spec-support/sample.ts';

const note = (cx: number, cy: number, cf: number, by: number, lx: number, ly: number, text: string): string =>
  `<svg viewBox="0 0 320 120" width="320" height="120" role="img" aria-label="An annotation on a mark"><circle cx="${cx}" cy="${cy}" r="5" fill="currentColor"></circle><circle class="cf-chart-annotation__ring" cx="${cx}" cy="${cy}" r="10"></circle><line class="cf-chart-annotation__leader" x1="${cx}" y1="${cy}" x2="${lx}" y2="${ly}"></line><rect class="cf-chart-annotation__box" x="${cf}" y="${by}" width="150" height="32" rx="4"></rect><text class="cf-chart-annotation__text" x="${cf + 8}" y="${by + 20}">${text}</text></svg>`;

export const samples: readonly Sample[] = [
  { name: 'Note to the right of a mark', html: note(60, 80, 110, 20, 110, 36, 'Most findings: 31') },
  { name: 'Note to the left of a mark', html: note(260, 80, 60, 20, 210, 36, 'Highest spend, $11,800') },
  { name: 'Note below a mark', html: note(160, 30, 85, 70, 160, 70, 'Only project over limit') },
];
