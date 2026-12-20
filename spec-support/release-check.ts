// Says what is missing in a commit before its version goes to npm. The release workflow runs it with the tag as the only argument, and stops when it
// prints a problem.
import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';

const manifestSchema = z.object({ version: z.string(), private: z.boolean().default(false) });
const NOT_PUBLISHED = 'not published in this form yet';

export type Release = { readonly tag: string; readonly manifest: string; readonly changes: string; readonly readme: string };

// The heading the release queue writes for a version: `## 0.2.0 - 2026-12-19`.
const hasEntry = (changes: string, version: string): boolean =>
  changes.split('\n').some((line) => line.startsWith(`## ${version} - `) && /^\d{4}-\d{2}-\d{2}$/.test(line.slice(`## ${version} - `.length)));

export const releaseProblems = ({ tag, manifest, changes, readme }: Release): readonly string[] => {
  const { version, private: refused } = manifestSchema.parse(JSON.parse(manifest));
  return [
    ...(tag === `v${version}` ? [] : [`The tag is ${tag}, and package.json has the version ${version}.`]),
    ...(refused ? ['package.json has "private": true, so npm refuses the package.'] : []),
    ...(hasEntry(changes, version) ? [] : [`CHANGELOG.md has no entry "## ${version} - <date>".`]),
    ...(readme.includes(NOT_PUBLISHED) ? ['README.md says that Confection is not published yet.'] : []),
  ];
};

if (import.meta.main) {
  const read = (file: string): string => fs.readFileSync(path.resolve(import.meta.dirname, '..', file), 'utf8');
  const problems = releaseProblems({
    tag: process.argv[2] ?? '',
    manifest: read('package.json'),
    changes: read('CHANGELOG.md'),
    readme: read('README.md'),
  });
  for (const problem of problems) {
    console.error(problem);
  }
  process.exitCode = problems.length === 0 ? 0 : 1;
}
