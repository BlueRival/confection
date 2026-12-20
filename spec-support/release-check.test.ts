import { describe, expect, it } from 'vitest';
import { releaseProblems } from './release-check.ts';

const READY = {
  tag: 'v1.2.0',
  manifest: '{ "name": "confection", "version": "1.2.0" }',
  changes: '# Change log\n\n## 1.2.0 - 2026-03-01\n\n- A new button.\n\n## 1.1.0 - 2026-02-01\n\n- A fix.\n',
  readme: '# Confection\n\n## Use it with your brand\n',
};

describe('the check before a release', () => {
  it('finds nothing in a commit that is ready', () => {
    expect(releaseProblems(READY)).toEqual([]);
  });

  it.each([
    ['a tag of another version', { tag: 'v1.3.0' }, 'The tag is v1.3.0, and package.json has the version 1.2.0.'],
    [
      'a package that npm refuses',
      { manifest: '{ "version": "1.2.0", "private": true }' },
      'package.json has "private": true, so npm refuses the package.',
    ],
    ['a version with no entry', { changes: '# Change log\n\n## 1.1.0 - 2026-02-01\n' }, 'CHANGELOG.md has no entry "## 1.2.0 - <date>".'],
    ['an entry with no date', { changes: '# Change log\n\n## 1.2.0 - not released yet\n' }, 'CHANGELOG.md has no entry "## 1.2.0 - <date>".'],
    [
      'an entry of a longer version',
      { changes: '## 11.2.0 - 2026-03-01\n## 1x2.0 - 2026-03-01\n' },
      'CHANGELOG.md has no entry "## 1.2.0 - <date>".',
    ],
    [
      'a README from before the first release',
      { readme: '## Status\n\nConfection is not published in this form yet.' },
      'README.md says that Confection is not published yet.',
    ],
  ])('names %s', (_name, change, problem) => {
    expect(releaseProblems({ ...READY, ...change })).toEqual([problem]);
  });

  it('names every problem at once', () => {
    expect(
      releaseProblems({ tag: 'v2.0.0', manifest: '{ "version": "0.0.0", "private": true }', changes: '', readme: 'not published in this form yet' }),
    ).toHaveLength(4);
  });
});
