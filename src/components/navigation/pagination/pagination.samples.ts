import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Page numbers in the middle of ten pages', tag: 'cf-pagination', settings: { totalPages: 10, page: 5 }, html: '' },
  {
    name: 'Items with a page size choice',
    tag: 'cf-pagination',
    settings: { totalItems: 248, pageSize: 25, pageSizeOptions: [10, 25, 50], page: 3, noun: 'records' },
    html: '',
  },
  {
    name: 'Links to pages',
    tag: 'cf-pagination',
    settings: { totalPages: 6, page: 2, hrefTemplate: '#page-{page}', label: 'Search result pages' },
    html: '',
  },
];
