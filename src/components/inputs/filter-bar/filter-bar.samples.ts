import type { Sample } from '../../../../spec-support/sample.ts';

const CONTROLS = '<bx-text-input slot="search" name="q" type="search" label="Search projects" value="storefront"></bx-text-input><select class="bx-select" name="environment" aria-label="Environment"><option value="">All environments</option><option value="Production" selected>Production</option><option value="Test">Test</option></select>';
const SEARCH_ONLY = '<bx-text-input slot="search" name="q" type="search" label="Search projects"></bx-text-input>';

export const samples: readonly Sample[] = [
  { name: 'Search and a filter in use', tag: 'bx-filter-bar', settings: { noun: 'projects', count: 12, total: 36 }, html: CONTROLS },
  { name: 'Only search, no filter active', tag: 'bx-filter-bar', settings: { noun: 'projects', count: 36, total: 36 }, html: SEARCH_ONLY },
  { name: 'Another noun, few results', tag: 'bx-filter-bar', settings: { noun: 'invoices', count: 3, total: 48 }, html: CONTROLS.replace('Search projects', 'Search invoices') },
];
