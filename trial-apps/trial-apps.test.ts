// Small applications, each with a brand of its own, made from the file that npm would publish and then used in each engine. This is the one test
// of the whole way a user goes. It needs a whole build (npm run build:all), takes about a minute and is not a part of npm test. The pictures are in .trial.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { Browser } from 'playwright';
import { afterAll, beforeAll, describe, expect, inject, it } from 'vitest';
import { z } from 'zod';
import { removeInside, removeWhole } from '../builder/pipeline/remove-tree.ts';
import { ENGINE_NAMES, launch } from '../library-tests/engines.ts';
import type { Engine } from '../library-tests/engines.ts';
import { installApp, missingExports, packLibrary } from './install-app.ts';
import type { Application, Packed } from './install-app.ts';
import { missingWithoutScripts, useApp, useExample } from './use-app.ts';
import type { ExampleVisit, Visit } from './use-app.ts';

declare module 'vitest' {
  interface ProvidedContext {
    /** The applications of this half: vitest.trial.config.ts. */
    applications: readonly Application[];
  }
}

const ROOT = path.resolve(import.meta.dirname, '..');
const PICTURES = path.join(ROOT, '.trial');
const family = z.object({ family: z.string() });
const brandSchema = z.object({ type: z.object({ headings: family, body: family, plain: family }) });

let browsers: readonly (readonly [Engine, Browser])[] = [];
let work = '';
let packed: Packed = { file: '', paths: [] };

beforeAll(async () => {
  fs.mkdirSync(PICTURES, { recursive: true });
  for (const name of inject('applications')) {
    ENGINE_NAMES.forEach((engine) => removeInside(PICTURES, path.join(PICTURES, `${name}-${engine}`)));
  }
  work = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'trial-')));
  packed = await packLibrary(work);
  browsers = await Promise.all(ENGINE_NAMES.map(async (engine) => [engine, await launch(engine)] as const));
});

afterAll(async () => {
  await Promise.all(browsers.map(([, browser]) => browser.close()));
  removeWhole(work);
});

it('packs every file that exports names', () => {
  const { exports } = z.object({ exports: z.json() }).parse(JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')));
  expect(missingExports(exports, packed.paths)).toEqual([]);
});

describe.concurrent.each(inject('applications'))('the %s application', (name) => {
  const visits = new Map<Engine, Visit>();
  const examples = new Map<Engine, ExampleVisit>();
  const visitIn = (engine: Engine): Visit => visits.get(engine) ?? expect.fail(`${name} was not used in ${engine}`);
  const exampleIn = (engine: Engine): ExampleVisit => examples.get(engine) ?? expect.fail(`the example in ${name} was not used in ${engine}`);
  let app = '';
  beforeAll(async () => {
    const folder = await installApp(name, packed.file, work);
    app = folder;
    await Promise.all(
      browsers.map(async ([engine, browser]) => {
        visits.set(engine, await useApp(browser, folder, path.join(PICTURES, `${name}-${engine}`)));
        examples.set(engine, await useExample(browser, folder));
      }),
    );
  });

  describe.each(ENGINE_NAMES)('in %s', (engine) => {
    it('has no error of any kind', () => {
      expect(visitIn(engine).errors).toEqual([]);
    });

    it('is drawn in the fonts of its own brand', () => {
      const { type } = brandSchema.parse(JSON.parse(fs.readFileSync(path.join(import.meta.dirname, name, 'brand.json'), 'utf8')));
      expect(visitIn(engine).titleFont).toContain(type.headings.family);
      expect(visitIn(engine).fontsLoaded).toEqual(expect.arrayContaining([type.headings.family, type.body.family]));
    });

    it('reads what a person types, chooses and checks', () => {
      expect(visitIn(engine).saved).toContain('Spring budget watches Billing. Email is on.');
    });

    it('opens a window, hears that it was closed, and opens it again', () => {
      expect(visitIn(engine).windowShown).toEqual([true, false, true]);
      expect(visitIn(engine).savedAfterDelete).toBe(0);
    });

    // The example of the project page, as the page shows it: a broken example fails here. The plain HTML example has no handlers.
    it('builds and runs the example of the project page', () => {
      expect(exampleIn(engine)).toEqual({ errors: [], buttons: ['Save', 'Cancel'], logged: name === 'html' ? [] : ['Saved', 'Cancelled'] });
    });
  });

  // Astro draws the components on the server. In the other applications a script draws the page.
  it.runIf(name === 'astro')('shows its header, table, chart and form with JavaScript off', async () => {
    const texts = ['Cloud costs', 'Reports', '$229,580', 'storefront-prod', 'Show the data as a table', 'Alert name', 'Save alert'];
    expect(await Promise.all(browsers.map(([, browser]) => missingWithoutScripts(browser, app, texts)))).toEqual(ENGINE_NAMES.map(() => []));
  });
});
