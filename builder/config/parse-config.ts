// The edge that takes a config: the value of a config file becomes a config with its defaults, or an error that says every problem.
import { BuilderError } from '../pipeline/builder-error.ts';
import { formatProblem, problemsOf } from './problems.ts';
import { configSchema } from './schema.ts';
import type { Config } from './schema.ts';

/** The config of the value given, which is what a config file holds. A value that is not a valid config throws, with one line for each problem. */
export function parseConfig<Raw>(raw: Raw): Config {
  const result = configSchema.safeParse(raw, { reportInput: true });
  if (result.success) {
    return result.data;
  }
  throw new BuilderError(['The config is not valid:', ...problemsOf(result.error.issues).map((problem) => `  ${formatProblem(problem)}`)].join('\n'));
}
