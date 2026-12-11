import type { Sample } from '../../../../spec-support/sample.ts';

const shape = (kind = '', width = ''): string => `<span aria-hidden="true" class="bx-skeleton-shape${kind ? ` bx-skeleton-shape--${kind}` : ''}${width ? ` bx-skeleton-shape--${width}` : ''}"></span>`;

export const samples: readonly Sample[] = [
  { name: 'Lines of text, three widths', html: `<div class="bx-stack bx-stack--tight" aria-busy="true">${shape()}${shape('', 'medium')}${shape('', 'short')}<p class="bx-visually-hidden-text" role="status">Loading the project summary</p></div>` },
  { name: 'A loading card', html: `<div class="bx-stack" aria-busy="true">${shape('circle')}${shape('title')}${shape('block')}${shape('value')}${shape('bar')}<p class="bx-visually-hidden-text" role="status">Loading the project summary</p></div>` },
  { name: 'A loading panel', html: `<div class="bx-stack" aria-busy="true">${shape('panel')}<div class="bx-stack bx-stack--tight">${shape()}${shape('', 'medium')}</div><p class="bx-visually-hidden-text" role="status">Loading the findings</p></div>` },
];
