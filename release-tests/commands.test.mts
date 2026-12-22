// Each script, run the way a workflow runs it: as a command of its own, with its input in
// the environment and on the command line. The rules themselves are tested where they are
// written. These tests cover what only a real run shows: that Node.js loads the script, that
// it reads its input, and what it prints and exits with.

import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { afterEach, beforeEach, describe, it } from 'vitest';
import { z } from 'zod';
import { type GitEnvironment } from '../.github/scripts/git.mts';
import { makeRepo, removeRepo } from './repo.mts';

const SCRIPTS = fileURLToPath(new URL('../.github/scripts/', import.meta.url));

// What a command left behind.
interface Ran {
  readonly status: number | null;
  readonly stdout: string;
  readonly stderr: string;
}

// Where a command runs, and with which environment variables.
interface Place {
  readonly cwd: string;
  readonly environment: GitEnvironment;
}

// The command gets only the variables named here, and the search path, so that a variable
// of the machine the tests run on cannot change what it does.
function run(script: string, args: readonly string[], place: Place): Ran {
  const ran = spawnSync(process.execPath, [`${SCRIPTS}${script}`, ...args], {
    cwd: place.cwd,
    env: { PATH: process.env['PATH'], ...place.environment },
    encoding: 'utf8',
  });
  return { status: ran.status, stdout: ran.stdout, stderr: ran.stderr };
}

// A script that does not read a repository runs here.
const ANYWHERE = SCRIPTS;

describe('a release script that reads no repository, run as a command', () => {
  it('rerun prints rerun, and why, when GitHub found no runner for every failed job', () => {
    const ran = run('rerun.mts', [], {
      cwd: ANYWHERE,
      environment: {
        ATTEMPT: '1',
        JOBS: JSON.stringify([
          {
            name: 'Real run / macOS arm64, Node 22',
            annotations: ['The job was not acquired by Runner of type hosted even after multiple attempts'],
          },
        ]),
      },
    });

    assert.deepEqual(ran, {
      status: 0,
      stdout: 'rerun: GitHub found no runner, or lost it, for: Real run / macOS arm64, Node 22\n',
      stderr: '',
    });
  });

  it('version-above prints the lowest tag above a version, or nothing when there is none', () => {
    const tags = JSON.stringify(['v0.2.13', 'v0.2.14', 'v0.2.20', 'v0.2.15', 'latest']);

    assert.deepEqual(run('version-above.mts', [], { cwd: ANYWHERE, environment: { VERSION: '0.2.14', TAGS: tags } }), {
      status: 0,
      stdout: 'v0.2.15\n',
      stderr: '',
    });
    assert.deepEqual(run('version-above.mts', [], { cwd: ANYWHERE, environment: { VERSION: '0.2.20', TAGS: tags } }), {
      status: 0,
      stdout: '',
      stderr: '',
    });
  });

  it('waited-for-order prints rerun only when the release stopped to wait for the version below', () => {
    const waited = run('waited-for-order.mts', [], { cwd: ANYWHERE, environment: { FAILED: '["Release order and npm tag"]' } });
    const failed = run('waited-for-order.mts', [], { cwd: ANYWHERE, environment: { FAILED: '["Tests / Lint"]' } });

    assert.deepEqual(waited, { status: 0, stdout: 'rerun: it waited for the version below\n', stderr: '' });
    assert.deepEqual(failed, { status: 0, stdout: 'stop: it failed for another reason\n', stderr: '' });
  });

  it('rerun prints stop, and why, when a job failed on its own', () => {
    const ran = run('rerun.mts', [], {
      cwd: ANYWHERE,
      environment: {
        ATTEMPT: '1',
        JOBS: '[{"name":"Lint","annotations":["Process completed with exit code 1."]}]',
      },
    });

    assert.deepEqual(ran, {
      status: 0,
      stdout: 'stop: Lint failed on its own\n',
      stderr: '',
    });
  });

  it('rerun fails, and says why, when JOBS is not a list of jobs', () => {
    const ran = run('rerun.mts', [], {
      cwd: ANYWHERE,
      environment: { ATTEMPT: '1', JOBS: '{"name":"Lint"}' },
    });

    assert.equal(ran.status, 1);
    assert.equal(ran.stdout, '');
    assert.match(ran.stderr, /^JOBS is not a list of jobs:\n /u);
  });

  it('checks prints the runs to start again for a failure from before the turn', () => {
    const ran = run('checks.mts', [], {
      cwd: ANYWHERE,
      environment: {
        CHECKS: JSON.stringify([
          { name: 'Coverage', bucket: 'fail', startedAt: '2026-12-21T17:00:00Z', link: 'https://github.com/o/r/actions/runs/111/job/9' },
        ]),
        SINCE: '2026-12-21T18:00:00Z',
        RERUN: 'false',
      },
    });

    assert.deepEqual(ran, { status: 0, stdout: 'rerun: 111\n', stderr: '' });
  });

  it('checks fails, and says why, when CHECKS is not a list of checks', () => {
    const ran = run('checks.mts', [], {
      cwd: ANYWHERE,
      environment: { CHECKS: '{"name":"Coverage"}', SINCE: '2026-12-21T18:00:00Z', RERUN: 'false' },
    });

    assert.equal(ran.status, 1);
    assert.equal(ran.stdout, '');
    assert.match(ran.stderr, /^CHECKS is not a list of checks:\n /u);
  });

  it('queue-head prints wait while GitHub gives the head from before the push', () => {
    const ran = run('queue-head.mts', [], {
      cwd: ANYWHERE,
      environment: {
        READ: 'a'.repeat(64),
        PUSHED: 'b'.repeat(64),
        BEFORE: 'a'.repeat(64),
        SEEN: 'false',
      },
    });

    assert.deepEqual(ran, { status: 0, stdout: 'wait\n', stderr: '' });
  });

  it('queue-head fails, and says why, when a commit is not a commit id', () => {
    const ran = run('queue-head.mts', [], {
      cwd: ANYWHERE,
      environment: {
        READ: 'main',
        PUSHED: 'b'.repeat(40),
        BEFORE: 'a'.repeat(40),
        SEEN: 'true',
      },
    });

    assert.equal(ran.status, 1);
    assert.equal(ran.stdout, '');
    assert.match(ran.stderr, /^READ, PUSHED, BEFORE or SEEN is not valid:\n /u);
  });

  it('publish-tag prints latest for a version above the latest on npm', () => {
    const ran = run('publish-tag.mts', [], {
      cwd: ANYWHERE,
      environment: { VERSION: '4.1.13', LATEST: '4.1.12' },
    });

    assert.deepEqual(ran, { status: 0, stdout: 'latest\n', stderr: '' });
  });

  it('publish-tag prints previous for a version below the latest on npm', () => {
    const ran = run('publish-tag.mts', [], {
      cwd: ANYWHERE,
      environment: { VERSION: '4.1.12', LATEST: '4.1.13' },
    });

    assert.deepEqual(ran, { status: 0, stdout: 'previous\n', stderr: '' });
  });

  it('publish-tag fails, and says why, without LATEST', () => {
    const ran = run('publish-tag.mts', [], {
      cwd: ANYWHERE,
      environment: { VERSION: '4.1.12' },
    });

    assert.equal(ran.status, 1);
    assert.equal(ran.stdout, '');
    assert.match(ran.stderr, /^VERSION or LATEST is not valid:\n {2}LATEST: /u);
  });

  it('release-order passes when the version below is on npm', () => {
    const ran = run('release-order.mts', [], {
      cwd: ANYWHERE,
      environment: {
        VERSION: '4.1.13',
        TAGS: 'v4.1.11\nv4.1.12\nv4.1.13\n',
        PUBLISHED: '["4.1.11","4.1.12"]',
      },
    });

    assert.deepEqual(ran, { status: 0, stdout: '', stderr: '' });
  });

  it('release-order fails, and names the release to publish first, when it is not', () => {
    const ran = run('release-order.mts', [], {
      cwd: ANYWHERE,
      environment: {
        VERSION: '4.1.13',
        TAGS: 'v4.1.11\nv4.1.12\nv4.1.13\n',
        PUBLISHED: '["4.1.11"]',
      },
    });

    assert.deepEqual(ran, {
      status: 1,
      stdout: '',
      stderr: '4.1.12 is not on npm yet. Releases are published in order: run the release of v4.1.12 first, then run this one again.\n',
    });
  });

  it('release-order fails when PUBLISHED is not JSON', () => {
    const ran = run('release-order.mts', [], {
      cwd: ANYWHERE,
      environment: {
        VERSION: '4.1.13',
        TAGS: 'v4.1.12',
        PUBLISHED: 'npm error',
      },
    });

    assert.equal(ran.status, 1);
    assert.equal(ran.stdout, '');
    assert.match(ran.stderr, /JSON/u);
  });

  it('release-order fails, and says why, when PUBLISHED is not a list of versions', () => {
    const ran = run('release-order.mts', [], {
      cwd: ANYWHERE,
      environment: {
        VERSION: '4.1.13',
        TAGS: 'v4.1.12',
        PUBLISHED: '"4.1.12"',
      },
    });

    assert.equal(ran.status, 1);
    assert.equal(ran.stdout, '');
    assert.match(ran.stderr, /^PUBLISHED is not a list of versions:\n /u);
  });

  it('change-scope prints the scope that BODY declares', () => {
    const ran = run('change-scope.mts', [], {
      cwd: ANYWHERE,
      environment: { BODY: 'A change.\n\nchange_scope: minor\n' },
    });

    assert.deepEqual(ran, { status: 0, stdout: 'minor\n', stderr: '' });
  });

  it('change-scope prints DEFAULT_SCOPE when there is no description', () => {
    const ran = run('change-scope.mts', [], {
      cwd: ANYWHERE,
      environment: { DEFAULT_SCOPE: 'revision' },
    });

    assert.deepEqual(ran, { status: 0, stdout: 'revision\n', stderr: '' });
  });

  it('change-scope fails, and says what to add, when no scope is declared', () => {
    const ran = run('change-scope.mts', [], { cwd: ANYWHERE, environment: {} });

    assert.deepEqual(ran, {
      status: 1,
      stdout: '',
      stderr: 'change_scope: missing. Add one line to the description: "change_scope: revision", "change_scope: minor" or "change_scope: major".\n',
    });
  });

  it('change-scope refuses a description that is longer than a description can be', () => {
    const ran = run('change-scope.mts', [], {
      cwd: ANYWHERE,
      environment: { BODY: 'a'.repeat(100_001) },
    });

    assert.deepEqual(ran, {
      status: 1,
      stdout: '',
      stderr: 'BODY or DEFAULT_SCOPE is not valid:\n  BODY: Too big: expected string to have <=100000 characters\n',
    });
  });

  it('set-version fails, and says how it is used, without a scope', () => {
    const ran = run('set-version.mts', [], { cwd: ANYWHERE, environment: {} });

    assert.deepEqual(ran, {
      status: 1,
      stdout: '',
      stderr: 'set-version: usage: set-version.mts [--preview] <revision|minor|major>\n',
    });
  });
});

describe('release-time, run as a command at the root of the repository', () => {
  const ROOT = fileURLToPath(new URL('../', import.meta.url));
  const { limitMinutes } = z.object({ limitMinutes: z.number() }).parse(JSON.parse(readFileSync(`${ROOT}.github/release-time.json`, 'utf8')));

  it('warns when the release took longer than the limit, and exits 0', () => {
    const ran = run('release-time.mts', [], {
      cwd: ROOT,
      environment: {
        VERSION: '0.2.0',
        MERGED_AT: '2026-12-19T08:00:00-07:00',
        TIMES: JSON.stringify({ created: '2012-12-01T16:49:15.384Z', '0.2.0': '2026-12-20T01:00:00.000Z' }),
      },
    });

    assert.deepEqual(ran, {
      status: 0,
      stdout: `::warning::The release, from the merge to npm, took 600.0 minutes, over the limit of ${String(limitMinutes)} minutes in .github/release-time.json.\n`,
      stderr: '',
    });
  });

  it('only warns, and exits 0, when its input is not valid: the package is already published', () => {
    const ran = run('release-time.mts', [], {
      cwd: ROOT,
      environment: { VERSION: '0.2.0', MERGED_AT: 'yesterday', TIMES: '{}' },
    });

    assert.deepEqual(ran, {
      status: 0,
      stdout: '::warning::The release time was not measured: VERSION, MERGED_AT or TIMES is not valid:\n  MERGED_AT: Invalid ISO datetime\n',
      stderr: '',
    });
  });
});

describe('a release script that reads a repository, run as a command', () => {
  let repo = '';

  beforeEach(() => {
    repo = makeRepo('1.2.3');
  });

  afterEach(() => {
    removeRepo(repo);
  });

  it('set-version --preview prints the version a merge now would get', () => {
    const ran = run('set-version.mts', ['--preview', 'minor'], {
      cwd: repo,
      environment: { BASE_REF: 'main', BODY: '## Change log\n- Fixed: a.' },
    });

    assert.deepEqual(ran, {
      status: 0,
      stdout: 'version: 1.3.0\n',
      stderr: '',
    });
  });
});
