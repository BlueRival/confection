import type { IconName } from '../../../shared/icon/icon-paths';
import type { ApprovalAction, ApprovalState, StageMark } from './approval-flow.types';

// The tone of the status pill for each state. Draft is the neutral tone, which has no modifier class.
export const TONES: Readonly<Record<string, string>> = { Draft: '', Submitted: 'info', 'In review': 'info', Approved: 'success', Returned: 'warning', Rejected: 'error' };

// The marker of each of the 4 stages for each state: done, current, upcoming, returned, or rejected.
export const MARKS: Readonly<Record<string, readonly StageMark[]>> = {
  Draft: ['current', 'upcoming', 'upcoming', 'upcoming'],
  Submitted: ['done', 'current', 'upcoming', 'upcoming'],
  'In review': ['done', 'current', 'upcoming', 'upcoming'],
  Approved: ['done', 'done', 'done', 'done'],
  Returned: ['done', 'done', 'returned', 'done'],
  Rejected: ['done', 'done', 'rejected', 'done'],
};
export const MARKER_ICON: Readonly<Partial<Record<StageMark, IconName>>> = { done: 'check', returned: 'warning', rejected: 'error' };
export const MARKER_WORD: Readonly<Record<StageMark, string>> = { done: 'Completed', current: 'Current', upcoming: 'Not started', returned: 'Returned', rejected: 'Rejected' };

// The actions the requester may take in each state.
export const ACTIONS: Readonly<Record<string, readonly ApprovalAction[]>> = {
  Draft: [['primary', 'Submit for approval', 'submit'], ['tertiary', 'Delete draft', 'delete']],
  Submitted: [['tertiary', 'Withdraw request', 'withdraw']],
  'In review': [['tertiary', 'Withdraw request', 'withdraw']],
  Returned: [['primary', 'Edit and resubmit', 'resubmit']],
  Rejected: [['secondary', 'Start a new request', 'restart']],
};

// The state that an action leads to. Delete changes nothing in the flow, and withdraw asks first.
export const RESULT: Readonly<Record<string, ApprovalState>> = { submit: 'Submitted', resubmit: 'Submitted', restart: 'Draft' };
