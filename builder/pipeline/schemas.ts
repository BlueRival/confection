// Helpers for the zod schemas of the pipeline and of the builders.
import { z } from 'zod';
import { BuilderError, messageOf } from './builder-error.ts';

/**
 * The schema of a member that is a function, for a function of the type `Signature`. It is z.custom and not z.function() on purpose: parsing
 * with z.function() gives back a wrapper that parses every argument and every result again on each call. That copies the arguments, drops
 * the keys that the argument schema does not name (a config and a context carry more than their schemas name), and rejects a `() => void`
 * that returns a value. Here a value is checked once to be a function and is passed on as it is. The types of the arguments and of the
 * result are written in `Signature`, from the types that the other schemas give.
 */
export const functionOf = <Signature extends (...args: never[]) => unknown>() => z.custom<Signature>((value) => typeof value === 'function', 'expected a function');

/** The schema of bytes, for a file's content that is read and written as it is. A value is checked once to be bytes and is passed on as it is. */
export const bytesSchema = z.custom<Uint8Array>((value) => value instanceof Uint8Array, 'expected bytes');

/** The value as `schema` reads it. A value that does not fit is a builder error: what the value is (a file, or a token of a file), then what is wrong and where. */
export function parsed<Schema extends z.ZodType>(schema: Schema, value: unknown, what: string): z.infer<Schema> {
  const result = schema.safeParse(value);
  if (!result.success) throw new BuilderError(`${what}: ${z.prettifyError(result.error)}`);
  return result.data;
}

/**
 * The value of the JSON text `text`, before any schema has read it. This is the one place of the factory that reads JSON text (the reader of a config,
 * lib/json.mjs, is the other, because it also gives the place of each key). Text that is not JSON is a builder error that names `what` and the problem.
 * Use it only where the value goes to a reader of its own next; everything else takes `parsedJson`.
 */
export function jsonValue(text: string, what: string) {
  try {
    return JSON.parse(text);
  } catch (error) {
    throw new BuilderError(`${what}: ${messageOf(error)}`);
  }
}

/** The value of the JSON text `text` as `schema` reads it. Text that is not JSON, or a value that does not fit, is a builder error that names `what` and the problem. */
export function parsedJson<Schema extends z.ZodType>(schema: Schema, text: string, what: string): z.infer<Schema> {
  return parsed(schema, jsonValue(text, what), what);
}
