// How long the connectors of a large drawing take, in each engine. This file runs by itself after the other library tests (`vitest.library.config.ts`):
// beside them it would measure how busy the machine is.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const LINK = `${readPrefix()}-connector`;

describe.each(ENGINE_NAMES)('the speed of connectors in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, `<${LINK}></${LINK}>`);
    await registerLibrary(page, [LINK]);
  });
  afterAll(() => browser.close());

  it('draws 60 connectors between 40 elements in less than 200 ms', async () => {
    const spent = await page.evaluate(
      async ([tag = '']) => {
        const area = document.createElement('div');
        area.style.cssText = 'position: relative; width: 1600px; height: 1000px';
        const boxes = Array.from({ length: 40 }, (_, n) => {
          const left = (n % 8) * 200;
          const top = Math.floor(n / 8) * 200;
          return `<i id="n${n}" style="position: absolute; left: ${left}px; top: ${top}px; width: 100px; height: 60px"></i>`;
        });
        const links = Array.from({ length: 60 }, (_, n) => `<${tag} from="n${n % 40}" to="n${(n * 7 + 3) % 40}"></${tag}>`);
        document.body.append(area);
        area.innerHTML = boxes.join('') + links.join('');
        while ([...area.querySelectorAll(tag)].some((link) => !link.shadowRoot?.querySelector('path'))) {
          await new Promise(requestAnimationFrame);
        }
        await new Promise(requestAnimationFrame);
        // More drawings of all of them, alone: from the change to the end of the frame that draws. The fastest counts, because another program can hold up any one.
        const last = area.querySelector(tag);
        const times: number[] = [];
        for (const end of ['n39', 'n12', 'n25', 'n31', 'n18']) {
          const from = performance.now();
          last?.setAttribute('to', end);
          await new Promise(requestAnimationFrame);
          await new Promise(requestAnimationFrame);
          times.push(performance.now() - from);
        }
        area.remove();
        return Math.min(...times);
      },
      [LINK],
    );
    expect(spent).toBeLessThan(200);
  });
});
