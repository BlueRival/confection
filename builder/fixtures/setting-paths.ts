// Every setting of the config schema, read from the schema itself, for the tests that hold a list of all settings against it.
import { z } from 'zod';
import { marks, unionOptions } from '../config/marks.ts';
import { configSchema } from '../config/schema.ts';

/** A setting: its path, with `[]` for the items of a list, and the values it allows when it is a choice. */
export interface Setting {
  readonly path: string;
  readonly choices: readonly string[];
}

type Place = readonly [path: string, schema: z.ZodType];

const schemaOf = z.custom<z.ZodType>((value) => value instanceof z.ZodType);

// The places inside a schema, or nothing for a value.
function inside([path, schema]: Place): readonly Place[] | undefined {
  const options = unionOptions.get(schema);
  if (options !== undefined) {
    return options.map((option) => [path, option]);
  }
  if (schema instanceof z.ZodOptional || schema instanceof z.ZodDefault || schema instanceof z.ZodPrefault) {
    return [[path, schemaOf.parse(schema.unwrap())]];
  }
  if (schema instanceof z.ZodArray) {
    return [[`${path}[]`, schemaOf.parse(schema.element)]];
  }
  if (schema instanceof z.ZodObject) {
    return Object.entries(schema.shape).map(([key, value]) => [path === '' ? key : `${path}.${key}`, schemaOf.parse(value)]);
  }
  return undefined;
}

export function settingsOfSchema(): readonly Setting[] {
  const found = new Map<string, Setting>();
  const open: Place[] = [['', configSchema]];
  for (let place = open.shift(); place !== undefined; place = open.shift()) {
    const places = inside(place);
    const [path, schema] = place;
    if (places === undefined) {
      found.set(path, { path, choices: (marks.get(schema)?.choices ?? []).map(String) });
    } else {
      open.push(...places);
    }
  }
  return [...found.values()];
}
