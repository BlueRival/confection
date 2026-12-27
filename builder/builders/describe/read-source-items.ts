// The edge of the description of the library: it reads every item from the source, by its file of samples, and gives it in the names of a config.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { z } from 'zod';
import { EXAMPLE_END, exampleSchema, SAMPLES_END, samplesSchema } from '../../../spec-support/sample.ts';
import type { Example } from '../../../spec-support/sample.ts';
import { sourceItemSchema } from '../../boundaries/library-description.ts';
import type { SourceItem } from '../../boundaries/library-description.ts';
import { listFiles } from '../../pipeline/sorted-files.ts';
import { HOST_SHEET, isItemStylesheet } from '../elements/elements-sheet.ts';
import { tokenUsesOf } from './token-uses.ts';
import { GUIDANCE_END, parseGuidance } from './guidance.ts';
import { classesOf, descriptionIn, renameSample, titleOf } from './source-items.ts';

const moduleSchema = z.object({ samples: samplesSchema });
const exampleModuleSchema = z.object({ example: exampleSchema });

/** How the items are given: the prefix and the names of the config. */
export interface ItemRules {
  readonly prefix: string;
  readonly rename: (text: string) => string;
  /** The place of a file in the names of the config, from its place in the source. */
  readonly renamePath: (relative: string) => string;
  /** The stylesheets that the build writes for an item, beside those of the source, by the id of the item. */
  readonly written: ReadonlyMap<string, string>;
  /** The names of the tokens, by the custom property of each. */
  readonly tokens: ReadonlyMap<string, string>;
}

async function readItem(componentsDir: string, file: string, { prefix, rename, renamePath, written, tokens }: ItemRules): Promise<SourceItem> {
  const folder = path.dirname(file);
  const [category = '', id = ''] = renamePath(path.relative(componentsDir, folder)).split(path.sep);
  const sheetsOf = (accept: (one: string) => boolean): string[] => listFiles(folder, accept).map((one) => rename(fs.readFileSync(one, 'utf8')));
  const sheets = [...sheetsOf((one) => isItemStylesheet(one, path.join(componentsDir, 'base'))), written.get(id) ?? ''];
  // The stylesheet of the host element of a component has no class of a page, and it reads tokens.
  const hostSheets = sheetsOf((one) => one.endsWith(HOST_SHEET));
  const { samples } = moduleSchema.parse(await import(pathToFileURL(file).href));
  const [guidance] = listFiles(folder, (one) => one.endsWith(GUIDANCE_END)).map((one) => parseGuidance(fs.readFileSync(one, 'utf8'), rename));
  const description = sheets.map(descriptionIn).find((text) => text !== undefined);
  return sourceItemSchema.parse({
    id,
    title: titleOf(id),
    category,
    ...(description !== undefined && { description }),
    classes: classesOf(sheets, prefix),
    tokens: tokenUsesOf([...sheets, ...hostSheets], tokens),
    samples: samples.map((sample) => renameSample(sample, rename)),
    ...(guidance && { guidance }),
  });
}

/** Every item under `componentsDir`, in the order of the paths. */
export const readSourceItems = (componentsDir: string, rules: ItemRules): Promise<readonly SourceItem[]> =>
  Promise.all(listFiles(componentsDir, (file) => file.endsWith(SAMPLES_END)).map((file) => readItem(componentsDir, file, rules)));

async function readExample(file: string, rename: (text: string) => string): Promise<Example> {
  const { example } = exampleModuleSchema.parse(await import(pathToFileURL(file).href));
  return { ...example, description: rename(example.description), samples: example.samples.map((sample) => renameSample(sample, rename)) };
}

/** Every example under `examplesDir`, in the names of a config and in the order of the paths. */
export const readExamples = (examplesDir: string, rename: (text: string) => string): Promise<readonly Example[]> =>
  Promise.all(listFiles(examplesDir, (file) => file.endsWith(EXAMPLE_END)).map((file) => readExample(file, rename)));
