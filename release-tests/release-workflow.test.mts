// What this repository says to the shared release workflow (https://github.com/BlueRival/.github-oss). The order of the steps, and every rule of a
// release, are tested there.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it } from 'vitest';

const ROOT = join(import.meta.dirname, '..');
const read = (...parts: readonly string[]): string => readFileSync(join(ROOT, ...parts), 'utf8');

describe('the shared release workflow', () => {
  it('is named by a full commit id, so a change there reaches this repository only through a pull request', () => {
    const uses = [...read('.github', 'workflows', 'release.yml').matchAll(/^ +uses: (?<what>\S+)/gmu)].map((match) => match.groups?.['what'] ?? '');
    assert.equal(uses.length, 1);
    assert.match(uses[0] ?? '', /^BlueRival\/\.github-oss\/\.github\/workflows\/oss\.yml@(?:[0-9a-f]{40}|[0-9a-f]{64})$/u);
  });

  it('checks the lock file at the top, and audit-lock-files.sh every other one that Dependabot updates', () => {
    const updated = [...read('.github', 'dependabot.yml').matchAll(/^ {6}- \/(?<folder>\S+)$/gmu)].map((match) => match.groups?.['folder'] ?? '');
    const audited = /^for folder in (?<folders>.+); do$/mu.exec(read('test', 'real', 'audit-lock-files.sh'))?.groups?.['folders']?.split(' ');
    assert.ok(updated.length > 0);
    assert.deepEqual(new Set(audited), new Set(updated));
  });
});
