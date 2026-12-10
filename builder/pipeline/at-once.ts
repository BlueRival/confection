// How many things one place of a run starts at the same time: tools in containers, builders of one wave, whole builds of a test, tabs of a browser. Each place has the number
// that suits a machine with nothing else to do, and every place asks here, so that one variable of the environment holds all of them down on a machine that has other work.
// The variable is the most that ONE place starts: places inside each other multiply (2 builds that each run 2 tools are 4 tools), and with 1 a run does one thing at a time.
// Who sets the variable, and from what, is not this repository's to know.
import { z } from 'zod';

export const AT_ONCE_VARIABLE = 'DESIGN_SYSTEM_FACTORY_AT_ONCE';

const mostSchema = z.string().regex(/^[1-9]\d*$/).transform(Number);

/** The environment as a place gets it: the variables of the process, or the ones a caller gives. */
const environmentSchema = z.record(z.string(), z.string().optional());
type Environment = z.infer<typeof environmentSchema>;

/** The number of the variable: the most that one place starts at the same time. Null when the variable is not set. A value that is no whole number from 1 up is refused. */
export function mostAtOnce(environment: Environment): number | null {
  const value = environment[AT_ONCE_VARIABLE];
  if (value === undefined) return null;
  const most = mostSchema.safeParse(value);
  if (!most.success) throw new Error(`${AT_ONCE_VARIABLE} is "${value}": it is the most things that one place of a run starts at the same time, a whole number from 1 up.`);
  return most.data;
}

/** How many things a place starts at the same time: the number it asks for, held down to the number of the variable when it is set, and never less than 1. */
export const atOnce = (wanted: number, environment: Environment): number => Math.max(1, Math.min(wanted, mostAtOnce(environment) ?? wanted));
