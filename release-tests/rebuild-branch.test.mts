import assert from 'node:assert/strict';
import { afterEach, beforeEach, describe, it } from 'vitest';
import { git } from '../.github/scripts/git.mts';
import {
  rebuildBranch,
  type RebuildResult,
} from '../.github/scripts/rebuild-branch.mts';
import { setVersion } from '../.github/scripts/set-version.mts';
import { BOT, commitAll, makeRepo, removeRepo, write } from './repo.mts';

describe('rebuildBranch', () => {
  let repo = '';

  // main has moved by one commit since the branch "change" was started from it.
  beforeEach(() => {
    repo = makeRepo('1.2.3');
    git(repo, ['checkout', '-q', '-b', 'change']);
    write(repo, 'a.txt', 'a\n');
    commitAll(repo, 'Add a');
    git(repo, ['checkout', '-q', 'main']);
    write(repo, 'b.txt', 'b\n');
    commitAll(repo, 'Add b');
  });

  afterEach(() => {
    removeRepo(repo);
  });

  function rebuild(): RebuildResult {
    return rebuildBranch({ repo, branch: 'change', onto: 'main', bot: BOT });
  }

  it('puts the commits of the branch on the new tip, without the version commit', () => {
    git(repo, ['checkout', '-q', 'change']);
    setVersion({
      repo,
      baseRef: 'main~1',
      scope: 'revision',
      bot: BOT,
      entries: ['Fixed: a.'],
      today: '2026-01-02',
    });
    git(repo, ['checkout', '-q', 'main']);

    const result = rebuild();

    assert.deepEqual(result, { status: 'rebuilt', commits: 1 });
    assert.equal(
      git(repo, ['log', '--format=%s|%an|%cn', 'main..change']),
      'Add a|Author|release[bot]',
    );
    assert.equal(
      git(repo, ['merge-base', 'main', 'change']),
      git(repo, ['rev-parse', 'main']),
    );
    assert.equal(git(repo, ['worktree', 'list']).split('\n').length, 1);
  });

  it('leaves a branch that already starts from the tip as it is', () => {
    rebuild();
    const before = git(repo, ['rev-parse', 'change']);

    assert.deepEqual(rebuild(), { status: 'up to date' });
    assert.equal(git(repo, ['rev-parse', 'change']), before);
  });

  it('moves a branch without commits of its own to the new tip', () => {
    git(repo, ['branch', 'behind', 'main~1']);

    const result = rebuildBranch({
      repo,
      branch: 'behind',
      onto: 'main',
      bot: BOT,
    });

    assert.deepEqual(result, { status: 'rebuilt', commits: 0 });
    assert.equal(
      git(repo, ['rev-parse', 'behind']),
      git(repo, ['rev-parse', 'main']),
    );
  });

  it('leaves out a commit whose change the new tip already has', () => {
    git(repo, ['checkout', '-q', 'change']);
    write(repo, 'b.txt', 'b\n');
    commitAll(repo, 'Add b as well');
    git(repo, ['checkout', '-q', 'main']);

    assert.deepEqual(rebuild(), { status: 'rebuilt', commits: 1 });
    assert.equal(git(repo, ['log', '--format=%s', 'main..change']), 'Add a');
  });

  it('reports a conflict and leaves the branch as it is', () => {
    git(repo, ['checkout', '-q', 'change']);
    write(repo, 'b.txt', 'other\n');
    commitAll(repo, 'Change b');
    git(repo, ['checkout', '-q', 'main']);
    const before = git(repo, ['rev-parse', 'change']);

    assert.deepEqual(rebuild(), {
      status: 'needs hands',
      reason: 'conflict in "Change b"',
    });
    assert.equal(git(repo, ['rev-parse', 'change']), before);
  });

  it('refuses a branch with a merge commit', () => {
    git(repo, ['checkout', '-q', 'change']);
    git(
      repo,
      ['merge', '-q', '--no-ff', '--no-verify', '-m', 'Merge main', 'main'],
      {
        GIT_AUTHOR_NAME: 'Author',
        GIT_AUTHOR_EMAIL: 'author@example.com',
        GIT_COMMITTER_NAME: 'Author',
        GIT_COMMITTER_EMAIL: 'author@example.com',
      },
    );
    write(repo, 'c.txt', 'c\n');
    commitAll(repo, 'Add c');
    git(repo, ['checkout', '-q', 'main']);
    write(repo, 'd.txt', 'd\n');
    commitAll(repo, 'Add d');

    assert.deepEqual(rebuild(), {
      status: 'needs hands',
      reason: 'the branch has merge commits',
    });
  });
});
