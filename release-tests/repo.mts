import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { git, type Bot, type GitEnvironment } from '../.github/scripts/git.mts';
import { removeWhole } from '../builder/pipeline/remove-tree.ts';

const AUTHOR: GitEnvironment = {
  GIT_AUTHOR_NAME: 'Author',
  GIT_AUTHOR_EMAIL: 'author@example.com',
  GIT_COMMITTER_NAME: 'Author',
  GIT_COMMITTER_EMAIL: 'author@example.com',
  GIT_AUTHOR_DATE: '2000-01-01T00:00:00Z',
  GIT_COMMITTER_DATE: '2000-01-01T00:00:00Z',
};

export const BOT: Bot = {
  name: 'release[bot]',
  email: 'release[bot]@example.com',
};

export function write(repo: string, file: string, text: string): void {
  writeFileSync(join(repo, file), text);
}

/** Commits everything in the working tree. Returns the id of the commit. */
export function commitAll(repo: string, message: string): string {
  git(repo, ['add', '-A']);
  git(repo, ['commit', '-q', '--no-verify', '-m', message], AUTHOR);
  return git(repo, ['rev-parse', 'HEAD']);
}

/**
 * A new repository in a temporary folder with one commit on main: a package at the given
 * version.
 */
export function makeRepo(version: string): string {
  const repo = mkdtempSync(join(tmpdir(), 'release-repo-'));
  git(repo, ['init', '-q', '-b', 'main']);
  // No maintenance in the background, which would write into .git while removeRepo removes it.
  git(repo, ['config', 'gc.auto', '0']);
  git(repo, ['config', 'maintenance.auto', 'false']);
  const manifest = { name: 'sample', version };
  const lock = {
    name: 'sample',
    version,
    lockfileVersion: 3,
    packages: { '': { name: 'sample', version } },
  };
  write(repo, 'package.json', `${JSON.stringify(manifest, null, 2)}\n`);
  write(repo, 'package-lock.json', `${JSON.stringify(lock, null, 2)}\n`);
  commitAll(repo, 'Start');
  return repo;
}

/** Removes a repository that makeRepo made. */
export function removeRepo(repo: string): void {
  removeWhole(repo);
}
