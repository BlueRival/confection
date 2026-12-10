// The shapes that values are put together in: a map with the keys it allows, a list with its size, a map of names chosen by the person, and a value that
// is text, a map, or a list. Each says what it expected in the words of a config, and none throws: a value that does not fit becomes an issue.
import { z } from 'zod';
import { marks, unionOptions } from './marks.ts';
import { describe, isMap } from './values.ts';

const wrongKind = (expected: string) => (issue: { readonly input?: unknown }): string => `expected ${expected}, got ${describe(issue.input)}`;

// The issue of a key that the map does not have. Its message is made when the path is known (problems.ts), because the hint names the path of the
// valid key, and the path of a map in a union is only known to the map that holds the union.
const refusedKey = (valid: readonly string[], removed: Readonly<Record<string, string>>) => z.custom(() => false, { params: { unknownKey: { valid, removed } } });

/**
 * A map with exactly these keys. A key that is not in `shape` is refused, with the hint of `removed` when it is a key that used to exist. `notAMap`
 * is what the message says when the value is not a map (the message adds what the value is). The keys of `shape` that are not optional are required.
 */
export function section<Shape extends z.ZodRawShape>(shape: Shape, { removed = {}, notAMap = 'expected a map' }: { readonly removed?: Readonly<Record<string, string>>; readonly notAMap?: string } = {}) {
  // catchall runs for each key that is not in the shape, so each unknown key is its own issue with its own path. Its type is cut back to the shape,
  // because a value that has an unknown key never passes.
  const closed = z.object(shape, { error: (issue) => `${notAMap}, got ${describe(issue.input)}` }).catchall(refusedKey(Object.keys(shape), removed)) as unknown as z.ZodObject<Shape, z.core.$strict>;
  marks.add(closed, { removed });
  return closed;
}

/**
 * The parameter of a rule between keys (`superRefine`): the rule runs when no key of the map or the list has a problem, so a value that is wrong is not
 * also reported by a rule that needs it right.
 */
export const whenValid = { when: ({ issues }: { readonly issues: readonly unknown[] }) => issues.length === 0 };

const sizeSchema = z.object({ min: z.number().int().optional(), max: z.number().int().optional() });
type Size = z.infer<typeof sizeSchema>;

/** A list of values of one kind, with the least and the most items it may have. */
export function list<Item extends z.ZodType>(item: Item, { min, max }: Size = {}) {
  const bound = (kind: 'needs' | 'allows') => (issue: { readonly input?: unknown }): string => {
    const count = Array.isArray(issue.input) ? issue.input.length : 0;
    const exactly = min !== undefined && min === max;
    return kind === 'needs' ? `needs ${exactly ? 'exactly' : 'at least'} ${min} items, has ${count}` : `allows ${exactly ? 'exactly' : 'at most'} ${max} items, has ${count}`;
  };
  let schema = z.array(item, { error: wrongKind('a list') });
  if (min !== undefined) schema = schema.min(min, { error: bound('needs') });
  if (max !== undefined) schema = schema.max(max, { error: bound('allows') });
  return schema;
}

/** A map whose keys the person chooses. `keyHint` says what a key is, for the message. Every value is of the one kind. */
export const dict = <Value extends z.ZodType>(value: Value, keyHint: string) => z.record(z.string(), value, { error: wrongKind(`a map of ${keyHint} to values`) });

/** A value the builder passes on and does not read. It may be left out. */
export const provisional = () => z.unknown().optional();

const KINDS = ['text', 'map', 'list'] as const;
const kindSchema = z.enum(KINDS);
type Kind = z.infer<typeof kindSchema>;
const schemaOfAny = z.custom<z.ZodType>((value) => value instanceof z.ZodType);
const byKindSchema = z.object({ text: schemaOfAny.optional(), map: schemaOfAny.optional(), list: schemaOfAny.optional() });
type ByKind = z.infer<typeof byKindSchema>;

const kindOf = (value: unknown, emptyIsText: boolean): Kind | undefined => {
  if (typeof value === 'string' || (emptyIsText && value === null)) return 'text';
  if (Array.isArray(value)) return 'list';
  return isMap(value) ? 'map' : undefined;
};

/**
 * A value that is text, a map, or a list, checked by the schema of its kind, so a problem is the problem of that schema and not "no option fits". An
 * empty value goes to the text schema when `emptyIsText` is on (the default), because that schema has the better message (for a color, the hint about #).
 * `expected` is what the message says for a value of no kind that is allowed.
 */
export function kindUnion<const Options extends ByKind>(options: Options, expected: string, emptyIsText = true): z.ZodType<z.output<NonNullable<Options[keyof Options]>>> {
  const byKind: ByKind = options;
  const schema = z.unknown().transform((value, context) => {
    const kind = kindOf(value, emptyIsText);
    const option = kind === undefined ? undefined : byKind[kind];
    if (option === undefined) {
      context.issues.push({ code: 'custom', input: value, message: `expected ${expected}, got ${describe(value)}` });
      return z.NEVER;
    }
    const result = option.safeParse(value, { reportInput: true });
    if (!result.success) {
      // The issues of the option are done; they come in as they are, with paths below this value.
      context.issues.push(
        ...result.error.issues.map((issue) => ({ code: 'custom' as const, input: 'input' in issue ? issue.input : undefined, path: issue.path, message: issue.message, params: 'params' in issue ? issue.params : undefined })),
      );
      return z.NEVER;
    }
    return result.data;
  });
  unionOptions.set(schema, KINDS.flatMap((kind) => byKind[kind] ?? []));
  return schema as unknown as z.ZodType<z.output<NonNullable<Options[keyof Options]>>>;
}
