// What the release queue makes of the head of a pull request it just pushed to. GitHub gives
// the pushed commit as the head a little after the push, so until it does, the head from
// before the push means "not yet", not a move. Once GitHub gave the pushed commit, any other
// head is a push by somebody else, which needs a new approval.

/** What the queue knows when it reads the head. */
export interface HeadRead {
  /** The head GitHub gives now. */
  readonly read: string;
  /** The commit the queue pushed. */
  readonly pushed: string;
  /** The head before the queue pushed. */
  readonly before: string;
  /** Whether GitHub gave the pushed commit as the head at an earlier read. */
  readonly seen: boolean;
}

/** wait: GitHub does not have the push yet. pushed: it does. moved: somebody else pushed. */
export type QueueHead = 'wait' | 'pushed' | 'moved';

/** What the head GitHub gives now means for the queue. */
export function queueHead(head: HeadRead): QueueHead {
  if (head.read === head.pushed) {
    return 'pushed';
  }
  if (head.read === head.before && !head.seen) {
    return 'wait';
  }
  return 'moved';
}
