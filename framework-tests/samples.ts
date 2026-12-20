// The samples of the elements, read from the files beside the source: each element as a page would use it, three times.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { z } from 'zod';
import { SAMPLES_END, samplesSchema } from '../spec-support/sample.ts';

const sheetSampleSchema = z
  .object({
    element: z.string(),
    name: z.string(),
    tag: z.string().optional(),
    settings: z.record(z.string(), z.json()),
    html: z.string(),
    inner: z.record(z.string(), z.record(z.string(), z.json())),
  })
  .readonly();
/** One sample on the sheet, with the element it belongs to. */
export type SheetSample = z.infer<typeof sheetSampleSchema>;
/** A value that JSON can hold, as the settings of a sample are. Interfaces, so that types built over it, such as Playwright's, stop. */
export type JsonValue = string | number | boolean | null | JsonList | SettingValues;
export interface JsonList extends ReadonlyArray<JsonValue> {}
/** The settings of one component, by name. */
export interface SettingValues {
  readonly [name: string]: JsonValue;
}
/** The settings of one sample: of its own component, and of the components inside it by name. */
export interface SampleSettings {
  readonly settings: SettingValues;
  readonly inner: { readonly [inner: string]: SettingValues };
}
export const sheetSamplesSchema = z.array(sheetSampleSchema).readonly();

const moduleSchema = z.object({ samples: samplesSchema });

/** Reads every file of samples under the folder `source`, in the order of their paths. */
export async function readSamples(source: string): Promise<readonly SheetSample[]> {
  const files = fs
    .readdirSync(source, { recursive: true, encoding: 'utf8' })
    .filter((file) => file.endsWith(SAMPLES_END))
    .toSorted();
  const read = await Promise.all(
    files.map(async (file) => ({ file, module: moduleSchema.parse(await import(pathToFileURL(path.join(source, file)).href)) })),
  );
  return read.flatMap(({ file, module }) =>
    module.samples.map((sample) => ({
      element: path.basename(file, SAMPLES_END),
      name: sample.name,
      tag: sample.tag,
      settings: sample.settings ?? {},
      html: sample.html,
      inner: sample.inner ?? {},
    })),
  );
}
