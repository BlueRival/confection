import type { Sample } from '../../../../spec-support/sample.ts';

const h = (level: number, size: string, text: string): string => `<h${level} class="bx-heading bx-heading--${size}">${text}</h${level}>`;

export const samples: readonly Sample[] = [
  { name: 'Display large page title', html: h(1, 'display-lg', 'One platform for every team') },
  { name: 'Default headline', html: '<h2 class="bx-heading">Open security findings</h2>' },
  { name: 'Small title, level four', html: h(4, 'title-sm', 'Network connectivity') },
];
