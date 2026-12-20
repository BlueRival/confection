// The contact sheet of the plain page, read aloud by a real screen reader. The other tests prove what the library gives a screen reader; only these
// prove that a screen reader says it. They are slow, so they are not part of npm test.
import fs from 'node:fs';
import path from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';
import type { z } from 'zod';
import { removeInside } from '../builder/pipeline/remove-tree.ts';
import { writePage } from '../framework-tests/pages.ts';
import { readSamples } from '../framework-tests/samples.ts';
import type { SheetSample } from '../framework-tests/samples.ts';
import { readSheet } from '../framework-tests/sheet.ts';
import { buildImage, listen } from './container.ts';
import { PASSED_OVER, SAYS_NOTHING } from './exceptions.ts';
import { readPageSchema, walkedPageSchema } from './heard.ts';
import type { Reading } from './heard.ts';
import { saysInOrder, unspoken, wrongKind } from './spoken.ts';
import { WALKS } from './walks.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST = path.join(ROOT, 'dist');
// Each run has a folder of its own, so two runs at once do not write the same files. The run removes it when it is done.
const WORK = path.join(ROOT, '.screen-reader', String(process.pid));
const PAGES = path.join(WORK, 'pages');
const HEARD = path.join(WORK, 'heard');

const CONTAINERS = 8;
// A page has to fit on the screen of the container, the longest samples included.
const SAMPLES_ON_A_PAGE = 25;

const heard = <Schema extends z.ZodType>(page: string, schema: Schema): z.infer<Schema> =>
  schema.parse(JSON.parse(fs.readFileSync(path.join(HEARD, `${page}.json`), 'utf8')));
const keyOf = ({ element, sample }: Reading): string => `${element}: ${sample}`;

let samples: readonly SheetSample[];
let readings: readonly Reading[];
let errors: readonly string[];
let walked: ReadonlyMap<string, readonly string[]>;

beforeAll(async () => {
  const source = path.join(ROOT, 'src');
  samples = await readSamples(source);
  const sheet = readSheet(DIST, samples);
  const write = (name: string, some: readonly SheetSample[]): Promise<void> =>
    writePage('plain', { ...sheet, samples: some, tokens: [], components: [], classes: [] }, path.join(PAGES, name), {
      root: ROOT,
      angularPackages: '',
    });
  // The samples are dealt out one by one, so the slow ones of one component come to different pages.
  const count = Math.ceil(samples.length / SAMPLES_ON_A_PAGE);
  const parts = Array.from({ length: count }, (_, page) => ({
    name: `sheet-${page}`,
    some: samples.filter((_sample, index) => index % count === page),
  }));
  // One walk on a page: a key press is heard only in the component under test.
  const walks = WALKS.map((walk, index) => ({ name: `walk-${index}`, walk }));
  try {
    await Promise.all([
      buildImage(ROOT),
      ...parts.map(({ name, some }) => write(name, some)),
      ...walks.map(async ({ name, walk }) => {
        await write(name, [walk.sample]);
        fs.writeFileSync(path.join(PAGES, name, 'keys.json'), JSON.stringify([{ index: 0, keys: walk.steps.map((step) => step.does) }]));
      }),
    ]);
    await listen(
      [...parts, ...walks].map(({ name }) => name),
      CONTAINERS,
      { pages: PAGES, dist: DIST, heard: HEARD },
    );
    const read = parts.map(({ name, some }) => ({ some, page: heard(name, readPageSchema) }));
    readings = read.flatMap(({ some, page }) =>
      page.samples.flatMap(({ index, speech, parts: given }) =>
        some.slice(index, index + 1).map(({ element, name }) => ({ element, sample: name, speech, parts: given })),
      ),
    );
    const steps = walks.map(({ name, walk }) => ({ walk, page: heard(name, walkedPageSchema) }));
    walked = new Map(steps.map(({ walk, page }) => [walk.name, page.flatMap(({ said }) => said)]));
    errors = [...read.flatMap(({ page }) => page.errors), ...steps.flatMap(({ page }) => page.flatMap((one) => one.errors))];
  } finally {
    removeInside(ROOT, WORK);
  }
});

describe('the contact sheet read aloud', () => {
  it('has every sample read, with no error on the page', () => {
    expect(errors).toEqual([]);
    expect(readings.map(keyOf).toSorted()).toEqual(samples.map(({ element, name }) => `${element}: ${name}`).toSorted());
  });

  it('has no silent sample but the ones that have nothing to say', () => {
    expect(
      readings
        .filter(({ speech }) => speech === '')
        .map(keyOf)
        .toSorted(),
    ).toEqual(Object.keys(SAYS_NOTHING).toSorted());
  });

  it('has every name and every text said', () => {
    const found = readings.flatMap((reading) => unspoken(reading).map((part) => `${keyOf(reading)}: ${part}`));
    const entries = Object.keys(PASSED_OVER);
    expect(found.filter((part) => !entries.some((entry) => part.startsWith(entry)))).toEqual([]);
    // An entry that nothing needs any more has to go.
    expect(entries.filter((entry) => !found.some((part) => part.startsWith(entry)))).toEqual([]);
  });

  it('has every control, link, heading and image said as what it is, in the state it is in', () => {
    expect(readings.flatMap((reading) => wrongKind(reading).map((part) => `${keyOf(reading)}: ${part}`))).toEqual([]);
  });
});

describe('used with the keyboard', () => {
  it.each(WALKS)('$name says what it is and what each key does', ({ name, steps }) => {
    const said = walked.get(name) ?? [];
    const wrong = steps.flatMap(({ does, says }, index) => (saysInOrder(said[index] ?? '', says) ? [] : [{ does, says, heard: said[index] }]));
    expect(wrong).toEqual([]);
  });
});
