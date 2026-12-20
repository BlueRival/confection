import type { Sample } from '../../../../spec-support/sample.ts';

const shape = (kind = '', width = ''): string =>
  `<span aria-hidden="true" class="cf-skeleton-shape${kind ? ` cf-skeleton-shape--${kind}` : ''}${width ? ` cf-skeleton-shape--${width}` : ''}"></span>`;

export const samples: readonly Sample[] = [
  {
    name: 'Lines of text, three widths',
    html: `<div class="cf-stack cf-stack--tight" aria-busy="true">${shape()}${shape('', 'medium')}${shape('', 'short')}<p class="cf-visually-hidden-text" role="status">Loading the project summary</p></div>`,
  },
  {
    name: 'A loading card',
    html: `<div class="cf-stack" aria-busy="true">${shape('circle')}${shape('title')}${shape('block')}${shape('value')}${shape('bar')}<p class="cf-visually-hidden-text" role="status">Loading the project summary</p></div>`,
  },
  {
    name: 'A loading panel',
    html: `<div class="cf-stack" aria-busy="true">${shape('panel')}<div class="cf-stack cf-stack--tight">${shape()}${shape('', 'medium')}</div><p class="cf-visually-hidden-text" role="status">Loading the findings</p></div>`,
  },
];
