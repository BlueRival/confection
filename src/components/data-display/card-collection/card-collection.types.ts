import type { FieldValue } from '../../../shared/printable';
import type { SortOrder, StatusTone } from '../../../shared/setting-types';

/** The status of one card: a label and an optional tone of the status pill. */
export interface CardStatus {
  readonly label: string;
  readonly tone?: StatusTone;
}

/** One card of a card collection. */
export interface CollectionCard {
  readonly id?: string;
  readonly title: string;
  readonly description?: string;
  readonly href?: string;
  readonly eyebrow?: string;
  readonly meta?: string;
  readonly status?: CardStatus;
  /** Any other field of a card can be the sort key of a sort option. */
  readonly [key: string]: FieldValue | CardStatus;
}

/** One choice of the sort field. */
export interface SortOption {
  readonly value: string;
  readonly label: string;
  readonly key: string;
  readonly direction?: SortOrder;
}
