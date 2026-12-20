import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it } from 'vitest';
import { missingPermissions } from './workflow-permissions.mts';

const WORKFLOWS = join(import.meta.dirname, '..', '.github', 'workflows');

// The calls of release 0.2.0: the job "tests" got only what its workflow gives, contents: read.
const CALLER = `on: push
permissions:
  contents: read
jobs:
  tests:
    uses: ./.github/workflows/called.yml
`;

const CALLED = `on: workflow_call
permissions:
  contents: read
jobs:
  test:
    runs-on: ubuntu-24.04
  time:
    permissions:
      contents: read
      actions: read # the times of the jobs
`;

describe('missingPermissions', () => {
  it('names the permission a called job asks for and its caller does not grant', () => {
    assert.deepEqual(missingPermissions({ 'caller.yml': CALLER, 'called.yml': CALLED }), [
      'caller.yml, job tests, does not grant actions: read, which called.yml, job time, asks for',
    ]);
  });

  it('passes when the calling job grants it', () => {
    const caller = CALLER.replace(
      '    uses:',
      '    permissions:\n      contents: read\n      actions: read\n    uses:',
    );

    assert.deepEqual(missingPermissions({ 'caller.yml': caller, 'called.yml': CALLED }), []);
  });

  it('counts write as granting read', () => {
    const caller = CALLER.replace('  contents: read\n', '  contents: write\n  actions: write\n');

    assert.deepEqual(missingPermissions({ 'caller.yml': caller, 'called.yml': CALLED }), []);
  });

  it('gives a called job without permissions those of its workflow', () => {
    const called = CALLED.replace('permissions:\n  contents: read\n', 'permissions:\n  issues: write\n');

    assert.deepEqual(missingPermissions({ 'caller.yml': CALLER, 'called.yml': called }).slice(0, 1), [
      'caller.yml, job tests, does not grant issues: write, which called.yml, job test, asks for',
    ]);
  });

  it('reads permissions: {} as none at all', () => {
    const caller = CALLER.replace('permissions:\n  contents: read\n', 'permissions: {}\n');

    assert.equal(missingPermissions({ 'caller.yml': caller, 'called.yml': CALLED }).length, 3);
  });

  it('holds for the workflows of this repository', () => {
    const files = readdirSync(WORKFLOWS).filter(name => name.endsWith('.yml'));
    const texts = Object.fromEntries(files.map(name => [name, readFileSync(join(WORKFLOWS, name), 'utf8')]));

    assert.deepEqual(missingPermissions(texts), []);
  });
});
