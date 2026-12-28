// The contact card, the summary card and the status card in each engine: examples made of a card and the parts in it.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { example as contact } from '../src/examples/contact-card.example.ts';
import { example as status } from '../src/examples/status-card.example.ts';
import { example as summary } from '../src/examples/summary-card.example.ts';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const prefix = readPrefix();
const BODY = [contact, summary, status]
  .map(({ title, samples }) => `<section aria-label="${title}">${samples.map(({ html }) => html).join('')}</section>`)
  .join('')
  .replaceAll(/(<\/?|class=")cf-/g, `$1${prefix}-`);
const TAGS = ['card', 'key-value-list', 'link', 'avatar', 'status', 'freshness-timestamp'].map((name) => `${prefix}-${name}`);

describe.each(ENGINE_NAMES)('cards made of other parts in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(page, TAGS);
  });
  afterAll(() => browser.close());
  const inCard = (name: string) => page.getByRole('region', { name, exact: true });

  it('gives a contact an address and a number to follow', async () => {
    const card = inCard('Contact card');
    const [mail, phone] = [card.getByRole('link', { name: 'help-desk@example.test' }), card.getByRole('link', { name: '555-0142' })];
    expect([await mail.getAttribute('href'), await phone.getAttribute('href')]).toEqual(['mailto:help-desk@example.test', 'tel:+15550142']);
  });

  it('opens the record from the whole summary card, and hides the facts while they load', async () => {
    const cards = inCard('Summary card').locator(TAGS[0] ?? '');
    await cards.first().getByText('Monthly spend').click();
    expect(new URL(page.url()).hash).toBe('#project');
    await expect.poll(() => cards.last().getByText('Monthly spend').isVisible()).toBe(false);
  });

  it('names the state of a service, and warns of an old check', async () => {
    const card = inCard('Status card')
      .locator(TAGS[0] ?? '')
      .last();
    expect(await card.getByText('Outage', { exact: true }).isVisible()).toBe(true);
    expect(await card.getByText('Older than 3 hours').isVisible()).toBe(true);
  });
});
