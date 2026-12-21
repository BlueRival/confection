import assert from 'node:assert/strict';
import { describe, it } from 'vitest';
import { git } from '../.github/scripts/git.mts';
import { makeRepo, removeRepo } from './repo.mts';

describe('makeRepo', () => {
  // git can start its maintenance in the background after a commit, which then writes into .git
  // while the test removes the repository (issue #114).
  it('makes a repository in which git runs no maintenance of its own', () => {
    const repo = makeRepo('1.0.0');
    try {
      assert.equal(git(repo, ['config', '--get', 'gc.auto']), '0');
      assert.equal(git(repo, ['config', '--get', 'maintenance.auto']), 'false');
    } finally {
      removeRepo(repo);
    }
  });
});
