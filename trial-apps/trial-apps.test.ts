// Four small applications, each with a brand of its own, made from the file that npm would publish and then used in a browser. This is the one test of the
// whole way a user goes. It needs a whole build (npm run build:all), takes about a minute and is not a part of npm test. The pictures are in .trial.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { chromium } from 'playwright';
import type { Browser } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { z } from 'zod';
import { removeInside, removeWhole } from '../builder/pipeline/remove-tree.ts';
import { APPLICATIONS, installApp, packLibrary } from './install-app.ts';
import { useApp } from './use-app.ts';
import type { Visit } from './use-app.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const PICTURES = path.join(ROOT, '.trial');
const family = z.object({ family: z.string() });
const brandSchema = z.object({ type: z.object({ display: family, text: family, mono: family }).partial() });

let browser: Browser;
let work = '';
let packed = '';

beforeAll(async () => {
  removeInside(ROOT, PICTURES);
  fs.mkdirSync(PICTURES);
  work = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'trial-')));
  [packed, browser] = await Promise.all([packLibrary(work), chromium.launch()]);
});

afterAll(async () => {
  await browser.close();
  removeWhole(work);
});

describe.concurrent.each(APPLICATIONS)('the %s application', (name) => {
  let visit: Visit;
  beforeAll(async () => {
    visit = await useApp(browser, await installApp(name, packed, work), path.join(PICTURES, name));
  });

  it('has no error of any kind', () => {
    expect(visit.errors).toEqual([]);
  });

  it('is drawn in the fonts of its own brand', () => {
    const { type } = brandSchema.parse(JSON.parse(fs.readFileSync(path.join(import.meta.dirname, name, 'brand.json'), 'utf8')));
    const text = type.text?.family ?? type.display?.family ?? '';
    expect(visit.titleFont).toContain(type.display?.family ?? text);
    expect(visit.fontsLoaded).toEqual(expect.arrayContaining([type.display?.family ?? text, text]));
  });

  it('reads what a person types, chooses and checks', () => {
    expect(visit.saved).toContain('Spring budget watches Billing. Email is on.');
  });

  it('opens a window, hears that it was closed, and opens it again', () => {
    expect(visit.windowShown).toEqual([true, false, true]);
    expect(visit.savedAfterDelete).toBe(0);
  });
});
