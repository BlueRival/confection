import type { Sample } from '../../../../spec-support/sample.ts';

const cell = (text: string): string => `<div class="cf-card cf-card--subtle"><p>${text}</p></div>`;
const cells = (count: number): string => Array.from({ length: count }, (_, i) => cell(`Cell ${i + 1}`)).join('');
const framed = (html: string): string => `<div class="cf-container cf-container--flush">${html}</div>`;

export const samples: readonly Sample[] = [
  { name: 'Three columns', html: framed(`<div class="cf-grid cf-grid--cols-3">${cells(6)}</div>`) },
  {
    name: 'A main column with a side column at the end, loose gap; the main column holds two columns',
    html: framed(
      `<div class="cf-grid cf-grid--side-end cf-grid--loose"><div class="cf-grid cf-grid--cols-2">${cells(4)}</div>${cell('Side column')}</div>`,
    ),
  },
  {
    name: 'A narrow side column at the start, one as wide as its content, and four columns with a tight gap',
    html: framed(
      `<div class="cf-stack"><div class="cf-grid cf-grid--side-start cf-grid--side-narrow">${cell('Side column')}${cell('Main column')}</div><div class="cf-grid cf-grid--side-start cf-grid--side-fit">${cell('Side column')}${cell('Main column')}</div><div class="cf-grid cf-grid--cols-4 cf-grid--tight">${cells(4)}</div></div>`,
    ),
  },
];
