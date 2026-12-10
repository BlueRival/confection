
const newTally = <Result>(length: number) => ({ results: new Array<Result>(length), failures: new Map<number, unknown>() });

/** The results of a run by the index of the item, and the errors of the tasks that failed by the index of the item. */
type Tally<Result> = ReturnType<typeof newTally<Result>>;

/** Waits for one task and keeps its result, or its error: a failed task never rejects here, so the others can end. */
async function record<Result>(tally: Tally<Result>, index: number, ending: () => Promise<Result>): Promise<void> {
  try {
    tally.results[index] = await ending();
  } catch (error) {
    tally.failures.set(index, error);
  }
}

/** The results, in the order of the items, or the error of the first failed item in the list. */
function finish<Result>(tally: Tally<Result>): Result[] {
  if (tally.failures.size > 0) throw tally.failures.get(Math.min(...tally.failures.keys()));
  return tally.results;
}

/**
 * Runs `task` on every item, at most `limit` tasks at a time, and returns the results in the order of the items, whatever order the tasks end in.
 * When a task fails, no task is started that comes later in the list, the tasks already started end, and the error of the first failed item in the list is
 * thrown (every item before a failed one was started, so that is the same error a loop over the list would have thrown).
 */
export async function mapBounded<Item, Result>(items: readonly Item[], limit: number, task: (item: Item, index: number) => Promise<Result>): Promise<Result[]> {
  if (!Number.isInteger(limit) || limit < 1) throw new RangeError(`the limit must be a whole number of at least 1, got ${String(limit)}`);
  const tally = newTally<Result>(items.length);
  let next = 0;
  const work = async (): Promise<void> => {
    while (next < items.length && tally.failures.size === 0) {
      const index = next;
      next += 1;
      await record(tally, index, () => task(items[index] as Item, index));
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, work));
  return finish(tally);
}
