// The rules of the slots that have one: a key path of the template's values to the schema its value must meet. `slots` sets any value by its key path, so
// the config schema does not know the keys; a value that a rule names is checked here, when the config is read.
import { z } from 'zod';
import { lettersAndDigits } from './kinds.ts';
import { isMap, joinPath } from './values.ts';

export const SLOT_RULES: Readonly<Record<string, z.ZodType>> = {
  // The platform code is written into document ids, so it is one word.
  'terms.platform.code': lettersAndDigits(),
};

/** The slots of a config: a map of key paths, and nested maps, to values. */
export const slotsMap = z.record(z.string(), z.unknown());
export type Slots = Readonly<z.infer<typeof slotsMap>>;
/** What a slot holds: any value. */
export type SlotValue = Slots[string];
const frameSchema = z.object({ prefix: z.string(), entries: z.custom<Iterator<[string, SlotValue]>>() }).readonly();
type Frame = z.infer<typeof frameSchema>;

const isFullMap = (value: SlotValue): value is Slots => isMap(value) && Object.keys(value).length > 0;
const frameOf = (prefix: string, map: Slots): Frame => ({ prefix, entries: Object.entries(map)[Symbol.iterator]() });

// What the value at the key path is after the slot at `keyPath` is put in place (the build puts the slots in the order they are written, and a later one wins).
// A slot at the key path replaces it, a slot above replaces everything below it, and a slot below makes a map of it.
function valueAfter(current: SlotValue, [keyPath, entry]: readonly [string, SlotValue], target: string): SlotValue {
  if (keyPath === target && !isFullMap(entry)) return entry;
  if (keyPath === target || keyPath.startsWith(`${target}.`)) return {};
  return target.startsWith(`${keyPath}.`) ? undefined : current;
}

/**
 * The value that the slots give at a key path, or undefined when they give none. A nested map and a dotted key both make a key path, and a later value wins.
 * Only the maps on the way to the key path are entered, so the number of steps is the number of its parts, whatever else the map holds.
 */
export function slotValueAt(slots: Slots, target: string): SlotValue {
  let value: SlotValue;
  const stack: Frame[] = [frameOf('', slots)];
  for (let frame = stack.at(-1); frame !== undefined; frame = stack.at(-1)) {
    const step = frame.entries.next();
    if (step.done === true) {
      stack.pop();
      continue;
    }
    const [key, entry] = step.value;
    const keyPath = joinPath(frame.prefix, key);
    if (target.startsWith(`${keyPath}.`) && isFullMap(entry)) stack.push(frameOf(keyPath, entry));
    else value = valueAfter(value, [keyPath, entry], target);
  }
  return value;
}

/** Adds an issue, at the key path of the slot, for each rule that the value of its slot does not meet. A slot that is not set is not checked. */
export function checkSlotRules(slots: Slots, context: z.RefinementCtx): void {
  for (const [keyPath, schema] of Object.entries(SLOT_RULES)) {
    const value = slotValueAt(slots, keyPath);
    if (value === undefined) continue;
    const result = schema.safeParse(value, { reportInput: true });
    if (result.success) continue;
    for (const issue of result.error.issues) context.addIssue({ code: 'custom', input: issue.input, path: [...keyPath.split('.'), ...issue.path.map(String)], message: issue.message });
  }
}
