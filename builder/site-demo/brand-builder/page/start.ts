// Starts the brand builder on its page.
import { fontsOf } from '../options.ts';
import { previewsWith, stockTextSchema } from '../preview-of.ts';
import { BrandBuilder } from './builder.ts';
import { find } from './dom.ts';

const BRANDS = '/oss/confection/overview/_assets/brands';

async function textAt(address: string): Promise<string> {
  const response = await fetch(address);
  if (!response.ok) {
    throw new Error(`${address} answered ${response.status}.`);
  }
  return response.text();
}

/** The page in a frame, once it has loaded. */
async function pageIn(frame: HTMLElement): Promise<Document> {
  if (!(frame instanceof HTMLIFrameElement)) {
    throw new Error('The preview is not a frame.');
  }
  // Before it loads, a frame holds an empty page.
  while (
    frame.contentDocument?.querySelector('#theme') === null ||
    frame.contentDocument === null ||
    frame.contentDocument.readyState === 'loading'
  ) {
    await new Promise((resolve) => {
      frame.addEventListener('load', resolve, { once: true });
    });
  }
  return frame.contentDocument;
}

// In a narrow window the preview stands under the form.
const narrow = matchMedia('(max-width: 52rem)');
const turn = (): void => {
  Reflect.set(find('#split'), 'orientation', narrow.matches ? 'vertical' : 'horizontal');
};
narrow.addEventListener('change', turn);
turn();

const stock = stockTextSchema.parse(JSON.parse(await textAt('library/stock.json')));
// The page of the website names the theme in its own address. The builder in its frame reads it there.
const theme = [location, parent.location].map(({ search }) => new URLSearchParams(search).get('theme')).find((name) => name !== null) ?? '';
const builder = new BrandBuilder({
  previewOf: previewsWith(stock),
  fonts: fontsOf(stock.files['fonts.json'] ?? '{}'),
  themeFile: (name) => textAt(`${BRANDS}/${encodeURIComponent(name)}.json`),
  samples: await pageIn(find('#samples')),
  app: await pageIn(find('#preview')),
  store: sessionStorage,
  leaving: globalThis,
  // Only the name of a theme, never a path.
  theme: /^[a-z]+$/u.test(theme) ? theme : '',
});
await builder.open();
find('#wait').remove();
find('#builder').hidden = false;
