// The order of the jobs of release.yml. A release that will not publish ends at once and frees the release line, so the next release does not
// wait for tests whose result cannot matter.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it } from 'vitest';

const RELEASE = readFileSync(join(import.meta.dirname, '..', '.github', 'workflows', 'release.yml'), 'utf8');

/** The jobs a job of release.yml waits for, from its `needs:` line. */
function needsOf(job: string): string[] {
  const block = RELEASE.split(/^ {2}(?=[\w-]+:\s*$)/mu).find((part) => part.startsWith(`${job}:`)) ?? '';
  const needs = /^ {4}needs: (.+)$/mu.exec(block)?.[1] ?? '';
  return needs
    .replaceAll(/[[\]\s]/gu, '')
    .split(',')
    .filter((name) => name !== '');
}

describe('release.yml', () => {
  it('runs the tests only once the release order allows this version to publish', () => {
    assert.deepEqual(needsOf('tests').toSorted(), ['npm-tag', 'ready']);
  });

  it('publishes only after the tests and the order check', () => {
    assert.deepEqual(needsOf('publish').toSorted(), ['npm-tag', 'tests']);
  });

  it('publishes the documentation only once npm has the version, so it never shows a version that is not out', () => {
    assert.deepEqual(needsOf('docs'), ['publish']);
  });
});
