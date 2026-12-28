import type { FieldValue } from '../../../shared/printable';

// One active filter of a filter bar. The control is the element that holds the filter, and the key tells one tag from another.
export interface ActiveFilter {
  name: string;
  label: string;
  value: FieldValue;
  // The value in words, and the whole text of the tag.
  words: string;
  text: string;
  search: boolean;
  control: Element;
  key: string;
}

// An active filter as the page receives it in the detail of cf-filters-change.
export type FilterDetail = Omit<ActiveFilter, 'control' | 'key' | 'words'>;
