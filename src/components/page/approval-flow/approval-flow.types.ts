// One event of the activity list of a request.
import type { TextKey } from '../../../shared/language/english';
export interface ApprovalEvent {
  date: string;
  text: string;
}

export type StageMark = 'done' | 'current' | 'upcoming' | 'returned' | 'rejected';

// One action of the requester: the variant of its button, its label, and its action key.
export type ApprovalAction = readonly [variant: 'primary' | 'secondary' | 'tertiary', label: TextKey, key: string];

/** Where a request is in the approval flow. */
export type ApprovalState = 'Draft' | 'Submitted' | 'In review' | 'Approved' | 'Returned' | 'Rejected';
