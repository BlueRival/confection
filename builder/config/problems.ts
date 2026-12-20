// The problems of a config as a person reads them: the key path, then what is wrong. The issues of zod are made into problems here, in one place, so
// every message has the same form.
import { z } from 'zod';
import { joinPath, nearest } from './values.ts';

export const problemSchema = z.object({ path: z.string(), message: z.string() }).readonly();
export type Problem = z.infer<typeof problemSchema>;

const unknownKeyParams = z.object({ unknownKey: z.object({ valid: z.array(z.string()), removed: z.record(z.string(), z.string()) }) });

// A key that the map does not have: the hint is the reason of a removed key, or the nearest valid key, or the list of valid keys.
function unknownKeyMessage(path: readonly string[], valid: readonly string[], removed: Readonly<Record<string, string>>): string {
  const key = path.at(-1) ?? '';
  // A key is only a removed key when the map says so itself: `constructor` and `toString` are not.
  const reason = Object.hasOwn(removed, key) ? removed[key] : undefined;
  if (reason !== undefined) {
    return `the key "${key}" is not supported; ${reason}`;
  }
  const parent = path.slice(0, -1).reduce(joinPath, '');
  const close = nearest(key, valid);
  return `unknown key "${key}". ${close ? `Nearest valid key: "${joinPath(parent, close)}".` : `Valid keys: ${valid.join(', ')}.`}`;
}

/** The problems of the issues that the config schema gave. */
export function problemsOf(issues: readonly z.core.$ZodIssue[]): Problem[] {
  return issues.map((issue) => {
    const path = issue.path.map(String);
    const joined = path.reduce(joinPath, '');
    const unknown = unknownKeyParams.safeParse('params' in issue ? issue.params : undefined);
    if (unknown.success) {
      return { path: joined, message: unknownKeyMessage(path, unknown.data.unknownKey.valid, unknown.data.unknownKey.removed) };
    }
    // A key of a map that has no value is a required key that is missing, and it is said at the map, which is where it belongs.
    if (issue.input === undefined && typeof issue.path.at(-1) === 'string') {
      const parent = path.slice(0, -1).reduce(joinPath, '');
      return { path: parent, message: `missing required key "${path.at(-1)}"${parent === '' ? '' : ` in ${parent}`}` };
    }
    return { path: joined, message: issue.message };
  });
}

/** A problem on one line: the key path, then the message. */
export const formatProblem = (problem: Problem): string => `${problem.path ? `${problem.path}: ` : ''}${problem.message}`;
