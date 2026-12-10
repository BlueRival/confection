// The order in which builders run. It works with loops only, so a long chain of needs cannot overflow the stack.
import { z } from 'zod';

/** What the order depends on: the name of a builder and the names of the builders it needs. An OutputBuilder is one. */
export const orderedSchema = z.object({ name: z.string(), needs: z.array(z.string()).readonly() }).readonly();
export type Ordered = z.infer<typeof orderedSchema>;

const sentence = (names: readonly string[]): string => names.join(', ');

function checkNames(builders: readonly Ordered[]): void {
  const known = new Set<string>();
  for (const { name } of builders) {
    if (known.has(name)) throw new Error(`two builders are named ${name}`);
    known.add(name);
  }
  for (const { name, needs } of builders) {
    const unknown = needs.find((need) => !known.has(need));
    if (unknown !== undefined) throw new Error(`${name} needs ${unknown}, which is not a builder`);
  }
}

// Every builder that waits has a need that waits too (a need that is not placed is among the ones that wait), so
// following the first such need from any builder walks into a cycle. A builder that only waits for the cycle is not in it.
function cycleAmong(waiting: readonly Ordered[]): readonly string[] {
  const byName = new Map(waiting.map((builder) => [builder.name, builder]));
  const path: string[] = [];
  let current = waiting[0];
  while (current !== undefined && !path.includes(current.name)) {
    path.push(current.name);
    current = current.needs.map((need) => byName.get(need)).find((need) => need !== undefined);
  }
  return current === undefined ? path : path.slice(path.indexOf(current.name));
}

/**
 * The builders in an order in which each comes after the ones it needs. A builder moves only as far as its needs ask, so
 * the rest keep the order of the list. A need that is not a builder, a name that is listed twice, and a cycle are errors
 * that name the builders. The input is not changed.
 */
export function orderOf<Builder extends Ordered>(builders: readonly Builder[]): readonly Builder[] {
  checkNames(builders);
  const placed = new Set<string>();
  const order: Builder[] = [];
  let waiting = builders;
  while (waiting.length > 0) {
    const next = waiting.find((builder) => builder.needs.every((need) => placed.has(need)));
    if (next === undefined) throw new Error(`these builders need each other in a cycle: ${sentence([...cycleAmong(waiting)].sort())}`);
    order.push(next);
    placed.add(next.name);
    waiting = waiting.filter((builder) => builder !== next);
  }
  return order;
}
