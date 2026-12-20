import type { Sample } from '../../../../spec-support/sample.ts';

const chart = (line: string, label: string, x: number, anchor: string): string =>
  `<svg width="360" height="120" viewBox="0 0 360 120" role="img" aria-label="${label}"><g class="cf-reference-line">${line}<text class="cf-reference-line__label" x="${x}" y="44" text-anchor="${anchor}">${label}</text></g></svg>`;

export const samples: readonly Sample[] = [
  {
    name: 'Target line',
    html: chart(
      '<line class="cf-reference-line__line cf-reference-line__line--target" x1="20" y1="60" x2="340" y2="60"></line>',
      'Spend target, $5,000',
      340,
      'end',
    ),
  },
  {
    name: 'Threshold line, dashed',
    html: chart(
      '<line class="cf-reference-line__line cf-reference-line__line--threshold" x1="20" y1="60" x2="340" y2="60"></line>',
      'Finding limit, 25',
      340,
      'end',
    ),
  },
  {
    name: 'Today line with a label chip',
    html: '<svg width="360" height="120" viewBox="0 0 360 120" role="img" aria-label="Today, October 31"><g class="cf-reference-line"><line class="cf-reference-line__line cf-reference-line__line--today" x1="180" y1="30" x2="180" y2="110"></line><rect class="cf-reference-line__chip" x="150" y="8" width="60" height="20" rx="4"></rect><text class="cf-reference-line__chip-text" x="180" y="18" dy="0.32em" text-anchor="middle">Today</text></g></svg>',
  },
];
