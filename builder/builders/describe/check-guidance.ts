// The check of the guidance, the last step of a build and of a test run: it fails when a file of guidance has a problem, after everything else is
// done. This is an edge: it reads every file of guidance in the source and lists every problem of them all, so one run shows everything there is to
// fix. Usage: node builder/builders/describe/check-guidance.ts.
import fs from 'node:fs';
import path from 'node:path';
import { listFiles } from '../../pipeline/sorted-files.ts';
import { GUIDANCE_END, guidanceProblems } from './guidance.ts';

/** One line for each problem of each file of guidance under `componentsDir`, in the order of the paths. */
const checkGuidance = (componentsDir: string): readonly string[] =>
  listFiles(componentsDir, (file) => file.endsWith(GUIDANCE_END)).flatMap((file) => guidanceProblems(fs.readFileSync(file, 'utf8')).map((problem) => `${path.relative(componentsDir, file)}: ${problem}`));

/** Prints every problem and gives the code that the program ends with: 1 when there is one, else 0. */
export function reportGuidance(componentsDir: string, print: (line: string) => void): number {
  const problems = checkGuidance(componentsDir);
  problems.forEach((problem) => print(problem));
  return Math.min(problems.length, 1);
}

if (import.meta.main) process.exitCode = reportGuidance(path.resolve(import.meta.dirname, '..', '..', '..', 'src', 'components'), console.error);
