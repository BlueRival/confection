// A form of the library in each engine: its fields inside shadow roots, dates and a group of address fields among them, a slow server, and the keyboard.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const prefix = readPrefix();
const TAGS = ['form', 'text-input', 'radio-group', 'date-picker', 'number-input', 'checkbox', 'date-range-picker', 'button'].map(
  (name) => `${prefix}-${name}`,
);
const [FORM, TEXT, RADIO, DATE, NUMBER, BOX, RANGE, BUTTON] = TAGS;
const BODY = `<form id="page-form"><${FORM} id="form">
  <${TEXT} name="user" id="user" label="User name"></${TEXT}>
  <${RADIO} name="contact" id="contact" label="Contact"></${RADIO}>
  <${TEXT} name="phone" id="phone" label="Phone"></${TEXT}>
  <${DATE} name="start" id="start" label="First day"></${DATE}>
  <${DATE} name="end" id="end" label="Last day"></${DATE}>
  <${NUMBER} name="seats" id="seats" label="Seats"></${NUMBER}>
  <${BOX} name="ship" id="ship" label="Send it by mail"></${BOX}>
  <div data-field="shipping">
    <${TEXT} name="street" id="street" label="Street address"></${TEXT}>
    <${TEXT} name="city" id="city" label="City"></${TEXT}>
    <${TEXT} name="zip" id="zip" label="ZIP code"></${TEXT}>
  </div>
  <${RANGE} name="stay" id="stay" label="Stay"></${RANGE}>
  <label for="note">Note</label><input id="note" name="note">
  <${BUTTON} type="submit" id="send">Send</${BUTTON}>
</${FORM}></form>`;

describe.each(ENGINE_NAMES)('a form in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
  });
  beforeEach(async () => {
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(page, TAGS);
    await page.evaluate(() => {
      const [form, contact] = ['form', 'contact'].map((id) => document.getElementById(id));
      Object.assign(contact ?? {}, {
        options: [
          { value: 'email', label: 'Email' },
          { value: 'phone', label: 'Phone' },
        ],
      });
      Object.assign(form ?? {}, {
        rules: {
          user: {
            required: true,
            // The mock server answers at once, or when the event "server-answers" comes while the page is marked as waiting for it.
            check: async (name: string) => {
              if (document.body.dataset['server'] === 'waits') {
                await new Promise((done) => document.addEventListener('server-answers', done, { once: true }));
              }
              return name === 'sam' ? 'This name is taken' : '';
            },
          },
          phone: { show: { contact: 'phone' }, required: true },
          end: { after: { field: 'start' } },
          seats: { min: 2 },
          shipping: { show: { ship: true } },
          street: { required: true, message: 'Enter a street address' },
          city: { required: true, message: 'Enter a city' },
          zip: { required: true, pattern: '[0-9]{5}', message: 'Enter a ZIP code' },
          stay: { show: { seats: { min: 5 } }, required: true },
          note: { maxLength: 5 },
        },
      });
      document.getElementById('page-form')?.addEventListener('submit', (event) => {
        event.preventDefault();
        const sent = [...new FormData(document.querySelector('form') ?? undefined).keys()].join(' ');
        document.body.dataset['sent'] = `${document.body.dataset['sent'] ?? ''}[${sent}]`;
      });
    });
    await expect.poll(() => page.locator('#phone').isHidden()).toBe(true);
  });
  afterAll(() => browser.close());

  const listed = (): Promise<string[]> => page.locator('#form [part="error-summary"] a').allInnerTexts();
  const sent = (): Promise<string | undefined> => page.evaluate(() => document.body.dataset['sent']);
  const type = async (id: string, text: string): Promise<void> => {
    await page.locator(`#${id} input`).first().fill(text);
    await page.locator(`#${id} input`).first().blur();
  };

  it('shows a field by an answer, sends it only while it is shown, and waits for a slow server before the page gets the submit', async () => {
    await page.evaluate(() => Object.assign(document.body.dataset, { server: 'waits' }));
    await type('user', 'ann');
    await page.locator('#contact input[value="phone"]').check();
    await expect.poll(() => page.locator('#phone').isVisible()).toBe(true);
    await type('phone', '555');
    await page.locator('#contact input[value="email"]').check();
    await expect.poll(() => page.locator('#phone').isHidden()).toBe(true);
    await page.locator('#send').click();
    await page.locator('#send').click();
    await expect.poll(() => page.locator('#form [part="status"]').innerText()).toBe('Checking your answers');
    expect(await sent()).toBeUndefined();
    await page.evaluate(() => {
      delete document.body.dataset['server'];
      document.dispatchEvent(new Event('server-answers'));
    });
    await expect.poll(sent).toBe('[user contact start end seats note]');
    await expect.poll(() => page.locator('#form [part="status"]').innerText()).toBe('');
  });

  it('lists the problems of every kind of field, with the keyboard from the list into the field', async () => {
    await type('user', 'sam');
    await type('start', '10/30/2026');
    await type('end', 'oct 29 2026');
    await type('seats', '1');
    await page.locator('#ship input').check();
    await page.locator('#note').fill('too long');
    await page.locator('#note').press('Enter');
    await expect
      .poll(listed)
      .toEqual([
        'This name is taken',
        'Last day: enter later than October 30, 2026',
        'Seats: enter 2 or more',
        'Enter a street address',
        'Enter a city',
        'Enter a ZIP code',
        'Note: enter 5 characters or fewer',
      ]);
    expect(await sent()).toBeUndefined();
    const at = (): Promise<string | undefined> => page.evaluate(() => document.activeElement?.id);
    expect(await at()).toBe('form');
    await page.keyboard.press(engine === 'webkit' ? 'Alt+Tab' : 'Tab');
    await page.keyboard.press('Enter');
    await expect.poll(at).toBe('user');
    await type('user', 'ann');
    await expect.poll(() => page.locator('#user [id="error"]').count()).toBe(0);
  });

  it('says first what a field finds wrong itself, asks two dates for both, and is not tied to a field that went away', async () => {
    await type('user', 'ann');
    await type('start', '13/45/2026');
    await type('seats', '6');
    await expect.poll(() => page.locator('#stay').isVisible()).toBe(true);
    await page.locator('#send').click();
    await expect
      .poll(async () => (await listed()).map((text) => text.slice(0, 18)))
      .toEqual(['Enter a real date ', 'Enter a start date', 'Enter an end date ']);
    await type('start', '10/30/2026');
    await type('seats', '3');
    await expect.poll(listed).toEqual([]);
    await page.locator('#send').click();
    await expect.poll(sent).toBe('[user start end seats note]');
  });

  it('takes rules that the page sets right after it put the form in the document, as the frameworks do', async () => {
    const isHidden = await page.evaluate(
      async ([form, text]) => {
        document.body.innerHTML = `<${form}><form><${text} name="a" label="A"></${text}><${text} name="b" label="B"></${text}></form></${form}>`;
        Object.assign(document.querySelector(form ?? '') ?? {}, { rules: { b: { show: { a: true } } } });
        await new Promise((done) => setTimeout(done, 300));
        return document.querySelector('[name="b"]')?.hasAttribute('hidden');
      },
      [FORM, TEXT],
    );
    expect(isHidden).toBe(true);
  });

  it('keeps a step of a multi-step form until its answers are fine, with the button and with Enter, and never leaves the page', async () => {
    const steps = `${prefix}-multi-step-form`;
    const step = `${prefix}-form-step`;
    await page.setContent(`<${steps} id="steps" heading="Request">
      <${step} heading="One"><${FORM} id="first"><form><label for="a">Name</label><input id="a" name="a"></form></${FORM}></${step}>
      <${step} heading="Two"><${TEXT} name="b" label="B"></${TEXT}></${step}>
    </${steps}>`);
    await registerLibrary(page, [steps, FORM ?? '']);
    await page.evaluate(() => Object.assign(document.getElementById('first') ?? {}, { rules: { a: { required: true } } }));
    const at = (): Promise<number> => page.evaluate(() => Number(Reflect.get(document.getElementById('steps') ?? {}, 'step')));
    const { href } = new URL(page.url());
    // The list of problems takes the focus in the frame after it is drawn. Text that is typed before that would go nowhere.
    const inList = (): Promise<boolean> => page.evaluate(() => document.activeElement?.id === 'first');
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect.poll(() => page.locator('#first [part="error-summary"] a').allInnerTexts()).toEqual(['Name: enter an answer']);
    await expect.poll(inList).toBe(true);
    await page.locator('#a').fill('');
    await page.locator('#a').press('Enter');
    await expect.poll(inList).toBe(true);
    expect(await at()).toBe(0);
    await page.locator('#a').fill('Sam');
    await page.locator('#a').press('Enter');
    await expect.poll(at).toBe(1);
    expect(page.url()).toBe(href);
  });
});
