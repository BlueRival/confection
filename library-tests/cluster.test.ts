// A stack inside a cluster in each engine: the stack takes the width that the other children leave, so its text does not break after every word.
// A cluster of the kind bottom puts the lower edges of its children on one line, as a row of fields with a button needs.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, registerLibrary } from './open-library.ts';

const BODY = `<div class="cf-cluster cf-cluster--between" style="width: 600px">
  <div id="text" class="cf-stack"><p style="margin: 0">Archive this project</p></div>
  <button id="action" style="width: 120px">Archive</button>
</div>
<div class="cf-cluster cf-cluster--bottom">
  <div id="tall" style="height: 60px">Field</div>
  <button id="short" style="height: 30px">Clear</button>
</div>`;

describe.each(ENGINE_NAMES)('a stack inside a cluster in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(page, []);
  });
  afterAll(() => browser.close());

  const boxOf = (id: string) => page.evaluate((name) => document.getElementById(name)?.getBoundingClientRect().toJSON(), id);

  it('takes the width the button leaves, on the same line as the button', async () => {
    const [text, action] = [await boxOf('text'), await boxOf('action')];
    expect(Math.round(text.width + action.width)).toBeGreaterThan(560);
    expect(Math.round(action.right)).toBe(Math.round(text.left) + 600);
    expect(text.height).toBeLessThan(30);
  });

  it('puts the lower edges of the children of a bottom cluster on one line', async () => {
    const [tall, short] = [await boxOf('tall'), await boxOf('short')];
    expect(Math.round(short.bottom)).toBe(Math.round(tall.bottom));
  });
});
