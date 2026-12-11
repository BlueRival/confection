// The samples of the elements, read from the files beside the source: each element as a page would use it, three times.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { z } from 'zod';
import { SAMPLES_END, samplesSchema } from '../spec-support/sample.ts';

const sheetSampleSchema = z.object({ element: z.string(), name: z.string(), tag: z.string().optional(), settings: z.record(z.string(), z.json()), html: z.string(), inner: z.record(z.string(), z.record(z.string(), z.json())) }).readonly();
/** One sample on the sheet, with the element it belongs to. */
export type SheetSample = z.infer<typeof sheetSampleSchema>;
export const sheetSamplesSchema = z.array(sheetSampleSchema).readonly();

const moduleSchema = z.object({ samples: samplesSchema });

/**
 * Reads every file of samples under the folder `source`, in the order of their paths. `leftOut` is the test for a file of an item that the built
 * library is without: a sheet shows no sample of such an item.
 */
export async function readSamples(source: string, leftOut: (file: string) => boolean): Promise<readonly SheetSample[]> {
  const files = fs
    .readdirSync(source, { recursive: true, encoding: 'utf8' })
    .filter((file) => file.endsWith(SAMPLES_END) && !leftOut(path.join(source, file)))
    .sort();
  const read = await Promise.all(files.map(async (file) => ({ file, module: moduleSchema.parse(await import(pathToFileURL(path.join(source, file)).href)) })));
  return read.flatMap(({ file, module }) => module.samples.map((sample) => ({ element: path.basename(file, SAMPLES_END), name: sample.name, tag: sample.tag, settings: sample.settings ?? {}, html: sample.html, inner: sample.inner ?? {} })));
}
