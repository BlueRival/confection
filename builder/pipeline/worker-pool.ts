// The pool of a process, whose places each run at most their wanted number of tasks at once, held down by the width variable (at-once.ts).
import { z } from 'zod';
import { functionOf } from './schemas.ts';
import { atOnce } from './at-once.ts';
import { mapBounded } from './bounded-map.ts';

/** The environment as a pool gets it: the variables of the process, or the ones a caller gives. */
const environmentSchema = z.record(z.string(), z.string().optional());

type PoolMap = <Item, Result>(items: readonly Item[], wanted: number, task: (item: Item, index: number) => Promise<Result>) => Promise<Result[]>;

/** The pool of a process, as it is passed on: its places, each one a call of `map`. */
export const poolSchema = z.object({ map: functionOf<PoolMap>() }).readonly();
export type Pool = z.infer<typeof poolSchema>;

/** The pool of a process. The process that starts the run calls it once and passes the pool on. */
export function poolOf(environment: z.input<typeof environmentSchema>): Pool {
  /** One place: `task` on every item, at most `wanted` at the same time, and no more than the width variable of the environment allows. The results are in the order of the items. */
  async function map<Item, Result>(items: readonly Item[], wanted: number, task: (item: Item, index: number) => Promise<Result>): Promise<Result[]> {
    return mapBounded(items, atOnce(wanted, environment), task);
  }
  return { map };
}
