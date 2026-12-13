// What the config schema knows about a value besides how to check it. The schema is the one place that says which keys are references, which
// maps refuse a key that was removed, and which options a union has, so the modules that read the schema (the reference list, the key list)
// find it here, on the schema of the value, and not in a second list.
import { z } from 'zod';

export const marks = z.registry<{
  /** The value is a path or an address (see references.ts). */
  readonly reference?: true;
  /** The keys that a map refuses with a message that says where the value goes now, by key. */
  readonly removed?: Readonly<Record<string, string>>;
  /** The values that a choice allows (kinds.ts), so a test that makes values reads them here and not from a second list. */
  readonly choices?: readonly (string | number)[];
  /** The pattern that a text must match (kinds.ts), for the same reason. It is kept as its source and flags, because a registry cannot hold a RegExp. */
  readonly pattern?: { readonly source: string; readonly flags: string };
}>();

/** The mark of a text that must match a pattern. */
export const patternMark = (regex: RegExp) => ({ pattern: { source: regex.source, flags: regex.flags } });

/** The schemas of a union by kind of value (structure.ts): the checking runs one of them, and the walk over the schema follows all of them. Kept apart from `marks` because a registry rewrites the schemas in what it holds. */
export const unionOptions = new WeakMap<object, readonly z.ZodType[]>();
