import assert from 'node:assert/strict';
import { describe, it } from 'vitest';
import { queueHead } from '../.github/scripts/queue-head-rules.mts';

const BEFORE = 'a'.repeat(40);
const PUSHED = 'b'.repeat(40);
const OTHER = 'c'.repeat(40);

describe('queueHead', () => {
  it('waits while GitHub still gives the head from before the push', () => {
    assert.equal(
      queueHead({ read: BEFORE, pushed: PUSHED, before: BEFORE, seen: false }),
      'wait',
    );
  });

  it('says pushed once GitHub gives the pushed commit as the head', () => {
    assert.equal(
      queueHead({ read: PUSHED, pushed: PUSHED, before: BEFORE, seen: false }),
      'pushed',
    );
  });

  it('says pushed when the push changed nothing, so the head was the pushed commit already', () => {
    assert.equal(
      queueHead({ read: PUSHED, pushed: PUSHED, before: PUSHED, seen: false }),
      'pushed',
    );
  });

  it('says moved for a head that is neither the pushed commit nor the one before', () => {
    assert.equal(
      queueHead({ read: OTHER, pushed: PUSHED, before: BEFORE, seen: false }),
      'moved',
    );
  });

  it('says moved when the head goes back to the commit before, after GitHub gave the pushed one', () => {
    assert.equal(
      queueHead({ read: BEFORE, pushed: PUSHED, before: BEFORE, seen: true }),
      'moved',
    );
  });

  it('says moved for another head after GitHub gave the pushed one', () => {
    assert.equal(
      queueHead({ read: OTHER, pushed: PUSHED, before: BEFORE, seen: true }),
      'moved',
    );
  });
});
