// Rebuilds a branch on top of another commit without its version commits, in a throwaway
// working tree. The branch moves only at the very end, so every failure leaves it exactly
// where it was. Never pushes.

import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { removeWhole } from '../../builder/pipeline/remove-tree.ts';
import {
  committer,
  git,
  gitSucceeds,
  type Bot,
  type GitEnvironment,
} from './git.mts';

/** What rebuildBranch works on: a branch of a repository, and the commit to put it on. */
export interface Rebuild {
  readonly repo: string;
  readonly branch: string;
  readonly onto: string;
  readonly bot: Bot;
}

/** What rebuildBranch did. "needs hands" means a person has to do it, and says why. */
export type RebuildResult =
  | { readonly status: 'needs hands'; readonly reason: string }
  | { readonly status: 'rebuilt'; readonly commits: number }
  | { readonly status: 'up to date' };

// The commits to apply, and where the branch is and where it goes.
interface Plan {
  readonly repo: string;
  readonly branch: string;
  readonly bot: Bot;
  /** The commit the branch points at now. */
  readonly old: string;
  /** The commit the branch is put on. */
  readonly base: string;
  readonly picks: readonly string[];
}

// How applying the commits ended: the number of commits made, or the subject of the commit
// that did not apply.
type Picked = { readonly conflict: string } | { readonly made: number };

function isVersionCommit(repo: string, commit: string): boolean {
  const format = '--format=%(trailers:key=Version-Commit,valueonly)';
  return git(repo, ['log', '-1', format, commit]) === 'true';
}

function list(text: string): readonly string[] {
  return text === '' ? [] : text.split('\n');
}

// Applies each commit in the working tree, keeping its author, date and message.
function pick(
  tree: string,
  commits: readonly string[],
  environment: GitEnvironment,
): Picked {
  let made = 0;
  for (const commit of commits) {
    if (!gitSucceeds(tree, ['cherry-pick', '-n', commit])) {
      return { conflict: git(tree, ['log', '-1', '--format=%s', commit]) };
    }
    // A change the new base already has leaves nothing staged.
    if (!gitSucceeds(tree, ['diff', '--cached', '--quiet'])) {
      git(
        tree,
        [
          '-c',
          'commit.gpgsign=false',
          'commit',
          '-q',
          '--no-verify',
          '-C',
          commit,
        ],
        environment,
      );
      made += 1;
    }
  }
  return { made };
}

// Applies the commits in a throwaway working tree on the base, then moves the branch there.
function rebuildInTree({
  repo,
  branch,
  bot,
  old,
  base,
  picks,
}: Plan): RebuildResult {
  const tree = mkdtempSync(join(tmpdir(), 'release-tree-'));
  try {
    git(repo, ['worktree', 'add', '-q', '--detach', tree, base]);
    const result = pick(tree, picks, committer(bot));
    if ('conflict' in result) {
      return {
        status: 'needs hands',
        reason: `conflict in "${result.conflict}"`,
      };
    }
    // The old value is passed so a branch that moved meanwhile is not overwritten.
    const tip = git(tree, ['rev-parse', 'HEAD']);
    git(repo, ['update-ref', `refs/heads/${branch}`, tip, old]);
    return { status: 'rebuilt', commits: result.made };
  } finally {
    gitSucceeds(repo, ['worktree', 'remove', '--force', tree]);
    removeWhole(tree);
    git(repo, ['worktree', 'prune']);
  }
}

/** Rebuilds the branch on `onto`, without its version commits. */
export function rebuildBranch({
  repo,
  branch,
  onto,
  bot,
}: Rebuild): RebuildResult {
  const old = git(repo, [
    'rev-parse',
    '--verify',
    `refs/heads/${branch}^{commit}`,
  ]);
  const base = git(repo, ['rev-parse', '--verify', `${onto}^{commit}`]);
  const range = `${base}..${old}`;
  const commits = list(git(repo, ['rev-list', '--reverse', range]));
  const picks = commits.filter(commit => !isVersionCommit(repo, commit));
  if (
    picks.length === commits.length &&
    git(repo, ['merge-base', base, old]) === base
  ) {
    return { status: 'up to date' };
  }
  if (git(repo, ['rev-list', '--merges', range]) !== '') {
    return { status: 'needs hands', reason: 'the branch has merge commits' };
  }
  return rebuildInTree({ repo, branch, bot, old, base, picks });
}
