// Turns a value nothing has checked into a typed one, through a schema.

import type { z } from 'zod';

/** A value nothing has checked yet. Only a schema may turn it into a typed value. */
export type Unchecked = Parameters<z.ZodType['parse']>[0];

interface Problem {
  readonly path: readonly PropertyKey[];
  readonly message: string;
}

// One line per problem: where it is, then what is wrong.
function describe(problems: readonly Problem[]): string {
  return problems
    .map(problem => {
      const where = problem.path.map(String).join('.');
      return where === ''
        ? `  ${problem.message}`
        : `  ${where}: ${problem.message}`;
    })
    .join('\n');
}

/**
 * The value as the schema types it. Throws an error that starts with `what` and lists every
 * problem when the value does not fit the schema.
 */
export function parseWith<Schema extends z.ZodType>(
  schema: Schema,
  input: Unchecked,
  what: string,
): z.output<Schema> {
  const result = schema.safeParse(input);
  if (!result.success) {
    throw new Error(`${what}:\n${describe(result.error.issues)}`);
  }
  return result.data;
}
