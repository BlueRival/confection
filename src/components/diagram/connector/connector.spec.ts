import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import { allInside, inside, textsOf } from '../../../../spec-support/user.ts';
import './connector.tsx';
import '../../cards/card/card.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './connector.samples.ts';

// The DOM of the specs computes no layout, so each end says where it is: data-at holds its left, top, width and height.
const rectOf = (element: Element): DOMRect => {
  const [x = 0, y = 0, width = 0, height = 0] = (element.getAttribute('data-at') ?? '0 0 600 300').split(' ').map(Number);
  return new DOMRect(x, y, width, height);
};
const nextFrame = (): Promise<void> => new Promise((done) => requestAnimationFrame(() => done()));
const settled = async (): Promise<void> => {
  await nextFrame();
  await rendered();
  await rendered();
};
/** A drawing with the ends a and b beside each other, and these connectors. Gives the connectors. */
const drawing = async (
  connectors: string,
  ends = '<b id="a" data-at="0 0 100 40">Shop</b><b id="b" data-at="200 0 100 40">Orders</b>',
): Promise<HTMLElement[]> => {
  const parent = await mount(`<div>${ends}${connectors}</div>`);
  await settled();
  return [...parent.querySelectorAll<HTMLElement>('cf-connector')];
};
const one = async (settings: string): Promise<HTMLElement> => {
  const [host] = await drawing(`<cf-connector from="a" to="b" ${settings}></cf-connector>`);
  return host ?? document.body;
};
const line = (host: HTMLElement): string | null => inside(host, '[part="line"]').getAttribute('d');
const sentence = (host: HTMLElement): string | null => inside(host, 'svg').getAttribute('aria-label');
const labelY = (host: HTMLElement): number => Number(inside(host, '[part="label"]').getAttribute('y'));
const colorOf = async (settings: string): Promise<string> => inside(await one(settings), 'svg').style.getPropertyValue('--_color');

describe('connector', () => {
  beforeEach(() => {
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function where(this: Element) {
      return rectOf(this);
    });
  });
  afterEach(() => vi.restoreAllMocks());

  it('draws a line from one element to the other, and none while an end is missing', async () => {
    expect(line(await one(''))).toBe('M100 20L200 20');
    const [host] = await drawing('<cf-connector from="a" to="nothing"></cf-connector>');
    expect(allInside(host ?? document.body, 'svg')).toEqual([]);
  });

  it('is drawn when its end arrives later, and again when an end gets another place', async () => {
    const [host = document.body] = await drawing('<cf-connector from="a" to="c"></cf-connector>');
    host.insertAdjacentHTML('beforebegin', '<i id="c" data-at="300 0 100 40">Late</i>');
    await vi.waitFor(() => expect(line(host)).toBe('M100 20L300 20'));
    document.getElementById('c')?.setAttribute('data-at', '0 200 100 40');
    Reflect.set(host, 'fromSide', 'bottom');
    await vi.waitFor(() => expect(line(host)).toBe('M50 40L50 200'));
  });

  it.each([
    ['', 'Shop to Orders'],
    ['arrows="start"', 'Orders to Shop'],
    ['arrows="both" label="Stock"', 'Shop to Orders and back, Stock'],
    ['arrows="none" state="closed"', 'Shop and Orders, Closed'],
    ['step="2" state="broken" label="Order"', 'Step 2, Shop to Orders, Order, Broken'],
  ])('says in one sentence what it joins: %s', async (settings, expected) => {
    expect(sentence(await one(settings))).toBe(expected);
  });

  it('names an end by its accessible name, then its label or heading, then its text', async () => {
    const at = 'data-at="0 0 100 40"';
    const [host = document.body] = await drawing(
      '<cf-connector from="a" to="b"></cf-connector>',
      `<b id="a" ${at} aria-label="Named">x</b><cf-card id="b" data-at="200 0 100 40" heading="Headed"></cf-card>`,
    );
    expect(sentence(host)).toBe('Named to Headed');
  });

  it('keeps clear of another connector between the same two elements', async () => {
    const pair = await drawing('<cf-connector from="a" to="b"></cf-connector><cf-connector from="b" to="a"></cf-connector>');
    const [first, second] = pair.map(line);
    expect(first).not.toBe(second?.split('L').toReversed().join('L'));
    expect(new Set(pair.map((host) => line(host)?.split(' ')[1])).size).toBe(2);
  });

  it('puts the label above a line with a mark, and on the line without one', async () => {
    expect(labelY(await one('label="Open"'))).toBe(20);
    expect(labelY(await one('label="Shut" state="closed"'))).toBeLessThan(20);
  });

  it('has a color of the brand only for 1 to 8, and only while it is open', async () => {
    expect(await colorOf('color="3"')).toBe('var(--cf-color-dataviz-categorical-3)');
    expect(await colorOf('color="9"')).toBe('');
    expect(await colorOf('color="3" state="broken"')).toBe('');
  });

  it('shows the number of its step', async () => {
    expect(textsOf(await one('step="4"'), '[part="step"]')).toEqual(['4']);
  });
});

// The samples have no layout here, so no connector is drawn in them: library-tests/connector.test.ts looks at them in the browsers.
checkContract(import.meta.dirname, samples, {
  classes: [
    '',
    '--broken',
    '--closed',
    '--dashed',
    '--dotted',
    '__arrowhead',
    '__label',
    '__label--gap',
    '__line',
    '__mark',
    '__step-circle',
    '__step-number',
  ].map((end) => `cf-connector${end}`),
});
