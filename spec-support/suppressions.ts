// Fails when a code file has a comment that switches a lint rule or the type check off for the code next to it. The type check has no setting
// that refuses those comments, so this reads the text of each file. `npm run -s check` runs it after the type check.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

// How each such comment starts, for oxlint, for ESLint and for the TypeScript compiler. A line counts wherever the words are.
const SUPPRESSION = /(?:eslint|oxlint)-(?:disable|enable)|@ts-(?:ignore|expect-error|nocheck)/u;

const FOUND = 'This line switches a lint rule or the type check off. Remove it and fix the code it hides.';

const CODE_FILES = ['*.js', '*.cjs', '*.mjs', '*.jsx', '*.ts', '*.cts', '*.mts', '*.tsx'];

// Files that a tool writes, with its own first lines, each time it runs. Stencil writes this one on every build.
const WRITTEN_BY_TOOLS = new Set(['src/components.d.ts']);

/** The numbers of the lines of a text that switch a lint rule or the type check off. The first line is 1. */
export const suppressionLines = (text: string): readonly number[] =>
  text.split('\n').flatMap((line, index) => (SUPPRESSION.test(line) ? [index + 1] : []));

// The code files of the repository: those git has, and new ones that git does not ignore, less those deleted and not yet staged.
function codeFiles(root: string): readonly string[] {
  const listed = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard', '-z', '--', ...CODE_FILES], {
    cwd: root,
    encoding: 'utf8',
  });
  return listed.split('\0').filter((file) => file !== '' && !WRITTEN_BY_TOOLS.has(file) && fs.existsSync(path.join(root, file)));
}

if (import.meta.main) {
  const root = path.resolve(import.meta.dirname, '..');
  const found = codeFiles(root).flatMap((file) =>
    suppressionLines(fs.readFileSync(path.join(root, file), 'utf8')).map((line) => `${file}:${String(line)}`),
  );
  for (const place of found) {
    console.error(`${place}: ${FOUND}`);
  }
  process.exitCode = found.length === 0 ? 0 : 1;
}
