// A browser the tests start draws a blurred shadow at once. On a machine that draws without a graphics card, WebKit pauses for seconds the first time,
// unless the setup of the tests has paid that cost already.
import { expect, it } from 'vitest';
import { countFrames, openBlurred } from './blurred-shadow.ts';
import { launch } from './engines.ts';

it('draws a blurred shadow under the mouse without a pause in WebKit', async () => {
  const browser = await launch('webkit');
  try {
    const page = await openBlurred(browser);
    // About 60 frames a second on any machine; a pause draws one or two.
    expect(await countFrames(page, 1000)).toBeGreaterThan(20);
  } finally {
    await browser.close();
  }
});
