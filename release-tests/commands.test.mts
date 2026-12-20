// Each script, run the way a workflow runs it: as a command of its own, with its input in
// the environment and on the command line. The rules themselves are tested where they are
// written. These tests cover what only a real run shows: that Node.js loads the script, that
// it reads its input, and what it prints and exits with.

import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { afterEach, beforeEach, describe, it } from 'vitest';
import { type GitEnvironment } from '../.github/scripts/git.mts';
import { makeRepo, removeRepo } from './repo.mts';

const SCRIPTS = fileURLToPath(
  new URL('../.github/scripts/', import.meta.url),
);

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
            annotations: [
              'The job was not acquired by Runner of type hosted even after multiple attempts',
            ],
          },
        ]),
      },
    });

    assert.deepEqual(ran, {
      status: 0,
      stdout:
        'rerun: GitHub found no runner for: Real run / macOS arm64, Node 22\n',
      stderr: '',
    });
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
      stderr:
        '4.1.12 is not on npm yet. Releases are published in order: run the release of ' +
        'v4.1.12 first, then run this one again.\n',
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
      stderr:
        'change_scope: missing. Add one line to the description: ' +
        '"change_scope: revision", "change_scope: minor" or "change_scope: major".\n',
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
      stderr:
        'BODY or DEFAULT_SCOPE is not valid:\n' +
        '  BODY: Too big: expected string to have <=100000 characters\n',
    });
  });

  it('set-version fails, and says how it is used, without a scope', () => {
    const ran = run('set-version.mts', [], { cwd: ANYWHERE, environment: {} });

    assert.deepEqual(ran, {
      status: 1,
      stdout: '',
      stderr:
        'set-version: usage: set-version.mts [--preview] <revision|minor|major>\n',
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
