// Makes the checked out pull request branch ready to merge: it puts the branch on top of
// its target branch as it is now, without the version commits it held, and adds one commit
// last that sets the version that follows the version of the target, and writes that
// version's entries into the change logs. The release queue runs it right before the merge,
// one pull request at a time. It commits and never pushes, so the caller decides when the
// result is published. It resets the working tree, so run it in a clean clone.
//
//   node set-version.mts <scope>             set the version (needs BOT_NAME and BOT_EMAIL)
//   node set-version.mts --preview <scope>   only print the version a merge now would get
//
// BASE_REF names the target branch as this clone knows it. BODY is the description of the
// pull request: its section "## Change log" lists the entries. DEFAULT_ENTRY is the entry
// of an author that cannot write that section. Both are text that anyone can write, so they
// travel in the environment and never in a command line. Run inside the repository.

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { z } from 'zod';
import {
  baseRefOf,
  botOf,
  git,
  gitSucceeds,
  identity,
  type Bot,
  type Environment,
} from './git.mts';
import {
  highestVersion,
  nextVersion,
  parseManifest,
  parseScope,
  readChangeLog,
  withRelease,
  type Release,
  type Scope,
} from './release-rules.mts';
import { parseWith } from './parse.mts';
import { rebuildBranch } from './rebuild-branch.mts';

const PACKAGE_FILES = ['package.json', 'package-lock.json'];

// The two files that list the releases, newest first, and what each starts with. They hold
// the same entries: CHANGELOG.md for a reader of the repository, and the release history of
// the project's page on the website. Only this script writes them.
const CHANGE_LOGS = [
  { file: 'CHANGELOG.md', start: '# Change log\n' },
  { file: 'site/pages/overview/history.md', start: '' },
] as const;

const FILES = [...PACKAGE_FILES, ...CHANGE_LOGS.map(each => each.file)];

// Generous: longer than a description is, and longer than an entry is.
const MAX_BODY_LENGTH = 100_000;
const MAX_ENTRY_LENGTH = 1000;

// Where the change log entries come from. A pull request without a description has an
// empty BODY. The environment holds much more, which passes.
const changeLogEnvironmentSchema = z.object({
  BODY: z.string().max(MAX_BODY_LENGTH).default(''),
  DEFAULT_ENTRY: z.string().max(MAX_ENTRY_LENGTH).default(''),
});

const USAGE = 'usage: set-version.mts [--preview] <revision|minor|major>';

/**
 * What setVersion works on: a repository, its target branch, the scope, the bot, the change
 * log entries of the change, and the day, as yyyy-mm-dd.
 */
export interface VersionChange {
  readonly repo: string;
  readonly baseRef: string;
  readonly scope: Scope;
  readonly bot: Bot;
  readonly entries: readonly string[];
  readonly today: string;
}

/** What setVersion did: the version the branch holds, and whether that took a commit. */
export interface VersionSet {
  readonly version: string;
  readonly committed: boolean;
}

// The version a pull request is raised from: the higher of the package version on the
// target branch and the highest release tag vX.Y.Z that branch holds. Both are read because
// either can be behind: a version that was never released must not be lowered by an older
// tag, and a tag must not be reused when the package file was left behind.
function baseVersion(repo: string, baseRef: string): string {
  const manifest = parseManifest(
    git(repo, ['show', `${baseRef}:package.json`]),
  );
  const tags = git(repo, ['tag', '--list', 'v*', '--merged', baseRef]).split(
    '\n',
  );
  return highestVersion([manifest.version, ...tags.map(tag => tag.slice(1))]);
}

/** The version the branch must hold: the one that follows the version of its target. */
export function wantedVersion(
  repo: string,
  baseRef: string,
  scope: Scope,
): string {
  return nextVersion(baseVersion(repo, baseRef), scope);
}

// Writes the version into both package files. npm owns their format, so npm writes them.
function writeVersion(repo: string, version: string): void {
  const options = [
    '--no-git-tag-version',
    '--allow-same-version',
    '--ignore-scripts',
  ];
  execFileSync('npm', ['version', version, ...options], {
    cwd: repo,
    stdio: 'ignore',
  });
}

// The text of a change log in the working tree, or what it starts with when it is not there.
function changeLogText(repo: string, file: string, start: string): string {
  const path = join(repo, file);
  return existsSync(path) ? readFileSync(path, 'utf8') : start;
}

// Writes the release into both change logs, as their newest release. A change log the
// branch does not have yet is started.
function writeChangeLogs(repo: string, release: Release): void {
  for (const { file, start } of CHANGE_LOGS) {
    const path = join(repo, file);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, withRelease(changeLogText(repo, file, start), release));
  }
}

/**
 * Sets the version in both package files, writes the release into both change logs, and
 * commits them as the bot.
 */
export function setVersion({
  repo,
  baseRef,
  scope,
  bot,
  entries,
  today,
}: VersionChange): VersionSet {
  const author = identity(bot);
  const version = wantedVersion(repo, baseRef, scope);
  writeVersion(repo, version);
  writeChangeLogs(repo, { version, date: today, entries });
  git(repo, ['add', ...FILES]);
  if (gitSucceeds(repo, ['diff', '--cached', '--quiet', '--', ...FILES])) {
    return { version, committed: false };
  }
  // Two -m options make the trailer its own paragraph, which is where git looks for one.
  // The trailer is how the rebuild of a branch finds this commit and leaves it out.
  git(
    repo,
    ['-c', 'commit.gpgsign=false', 'commit', '-q', '--no-verify']
      .concat(['-m', `Set version to ${version}`, '-m', 'Version-Commit: true'])
      .concat(['--', ...FILES]),
    author,
  );
  return { version, committed: true };
}

// Whether the commit holds the same files as HEAD, and sits on top of the target branch.
function sameAs(repo: string, commit: string, baseRef: string): boolean {
  return (
    gitSucceeds(repo, ['diff', '--quiet', commit, 'HEAD']) &&
    gitSucceeds(repo, ['merge-base', '--is-ancestor', baseRef, commit])
  );
}

// Puts the checked out branch on its target without its version commits, then sets the
// version. A branch that held the same result already is left as it was, so a run that
// changes nothing pushes nothing.
function rebuildAndSet(change: VersionChange): string {
  const { repo, baseRef, bot } = change;
  const branch = git(repo, ['symbolic-ref', '--short', 'HEAD']);
  const old = git(repo, ['rev-parse', 'HEAD']);
  const rebuilt = rebuildBranch({ repo, branch, onto: baseRef, bot });
  if (rebuilt.status === 'needs hands') {
    return `needs hands: ${rebuilt.reason}`;
  }
  git(repo, ['reset', '-q', '--hard', branch]);
  const { version } = setVersion(change);
  if (sameAs(repo, old, baseRef)) {
    git(repo, ['reset', '-q', '--hard', old]);
    return `version: ${version} (unchanged)`;
  }
  return `version: ${version} (committed)`;
}

// The scope the command line names.
function scopeOf(text?: string): Scope {
  if (text === undefined) {
    throw new Error(USAGE);
  }
  return parseScope(text);
}

// The change log entries of the pull request. Throws when its description lists none.
function entriesOf(environment: Environment): readonly string[] {
  const input = parseWith(
    changeLogEnvironmentSchema,
    // Only the two variables, read by name: the rest of the environment may hold secrets.
    {
      BODY: environment['BODY'],
      DEFAULT_ENTRY: environment['DEFAULT_ENTRY'],
    },
    'BODY or DEFAULT_ENTRY is not valid',
  );
  return readChangeLog(input.BODY, input.DEFAULT_ENTRY);
}

/** Where and when a command runs: the repository, and the moment of the call. */
export interface Call {
  readonly repo: string;
  /** Its day, in UTC, is the day of the release. */
  readonly now: Readonly<Date>;
}

/** Does what the command line asks, in the repository of the call. Returns the line to print. */
export function main(
  args: readonly string[],
  environment: Environment,
  { repo, now }: Call,
): string {
  const [first, second] = args;
  const baseRef = baseRefOf(environment);
  if (first === '--preview') {
    const scope = scopeOf(second);
    entriesOf(environment);
    return `version: ${wantedVersion(repo, baseRef, scope)}`;
  }
  const scope = scopeOf(first);
  const bot = botOf(environment);
  const entries = entriesOf(environment);
  const today = now.toISOString().slice(0, 10);
  return rebuildAndSet({ repo, baseRef, scope, bot, entries, today });
}

// Run as a command by release-tests/commands.test.mts, in a process that the coverage does not reach.
/* v8 ignore start */
if (import.meta.main) {
  try {
    const call = { repo: process.cwd(), now: new Date() };
    console.log(main(process.argv.slice(2), process.env, call));
  } catch (caught) {
    if (!(caught instanceof Error)) {
      throw caught;
    }
    console.error(`set-version: ${caught.message}`);
    process.exitCode = 1;
  }
}
/* v8 ignore stop */
