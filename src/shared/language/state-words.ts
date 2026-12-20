// The words of a state that a setting takes as its value, such as state="In review" or a task whose status is "Completed". The value stays the
// same in every language, because it is part of the interface of the library; the word a page shows for it comes from the language of the page.
import { textOf } from './language';
import type { english } from './english';

// Each state word, in lower case, and the key of the text that names it on a page.
export const STATE_WORDS: Readonly<Record<string, keyof typeof english>> = {
  operational: 'operational',
  degraded: 'degraded',
  outage: 'outage',
  maintenance: 'maintenance',
  unknown: 'unknown',
  investigating: 'investigating',
  identified: 'identified',
  monitoring: 'monitoring',
  resolved: 'resolved',
  'not started': 'notStarted',
  'in progress': 'inProgress',
  completed: 'completed',
  'cannot start yet': 'cannotStartYet',
  draft: 'draft',
  submitted: 'submitted',
  'in review': 'inReview',
  approved: 'approved',
  returned: 'returned',
  rejected: 'rejected',
  passed: 'passed',
  attached: 'attached',
  'needs attention': 'needsAttention',
  failed: 'failed',
  missing: 'missing',
};

// The word a page shows for a state value: the text of its key in the language of the page, or the value itself when it is not a known state.
export const stateWord = (where: Element, value: string): string => {
  const key = STATE_WORDS[value.toLowerCase()];
  return key ? textOf(where, key) : value;
};
