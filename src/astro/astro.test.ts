// @vitest-environment happy-dom
// The entry for Astro: the settings of a component as text, and the page that the server draws.
import { describe, expect, it } from 'vitest';
import { attributesWith } from './attributes.ts';
import { drawWith, placeSlots } from './draw.ts';
import type { Draw } from './draw.ts';

const OWN = { heading: 'heading', isOpen: 'is-open', rows: 'rows', pick: 'pick' };

describe('the settings of a component', () => {
  const attributesOf = attributesWith((value) => `written:${JSON.stringify(value)}`);

  it('take the names of their attributes, and a list or an object is written as data', () => {
    expect(attributesOf({ heading: 'Offices', isOpen: true, rows: [{ id: 1 }] }, OWN)).toEqual({
      heading: 'Offices',
      'is-open': true,
      rows: 'written:[{"id":1}]',
    });
  });

  it('keep an off as a word, because Astro leaves out what is false', () => {
    expect(attributesOf({ isOpen: false }, OWN)).toEqual({ 'is-open': 'false' });
  });

  it('are left out when they have no value', () => {
    expect(attributesOf({ heading: undefined, rows: null }, OWN)).toEqual({});
  });

  it('leave everything that is not a setting to Astro', () => {
    const others = { id: 'a', hidden: false, style: { color: 'red' }, 'class:list': ['b'], 'data-count': 0, constructor: 'c' };
    expect(attributesOf(others, OWN)).toEqual(others);
  });

  it('cannot be a function, and the error says what to do', () => {
    expect(() => attributesOf({ pick: () => true }, OWN)).toThrow(/"pick" is a function.*in a script of the page/u);
  });
});

const placedIn = (html: string): string => {
  document.body.innerHTML = html;
  placeSlots(document);
  return document.body.innerHTML;
};

describe('the content of a named slot', () => {
  it('stands in its component with the name of the slot, and the spaces around it are gone', () => {
    expect(placedIn('<a-card><p>Text</p><astro-slot-content name="footer">\n <b>One</b> <i>Two</i>\n</astro-slot-content></a-card>')).toBe(
      '<a-card><p>Text</p><b slot="footer">One</b><i slot="footer">Two</i></a-card>',
    );
  });

  it('may be only a text, or a component with a named slot of its own', () => {
    expect(placedIn('<a-card><astro-slot-content name="footer">Read more</astro-slot-content></a-card>')).toBe(
      '<a-card><span slot="footer">Read more</span></a-card>',
    );
    const inner = '<a-menu><astro-slot-content name="icon"><i></i></astro-slot-content></a-menu>';
    expect(placedIn(`<a-card><astro-slot-content name="top">${inner}</astro-slot-content></a-card>`)).toBe(
      '<a-card><a-menu slot="top"><i slot="icon"></i></a-menu></a-card>',
    );
  });
});

const page = (body: string, type = 'text/html; charset=utf-8'): Response =>
  new Response(body, { status: 404, headers: { 'content-type': type, 'content-length': '9', 'x-own': 'kept' } });

const broken: Draw = () => Promise.resolve({ html: '', diagnostics: [{ level: 'error', messageText: 'no data' }] });

describe('the middleware', () => {
  const seen: boolean[] = [];
  const draw: Draw = (html, { fullDocument }) => {
    seen.push(fullDocument);
    return Promise.resolve({ html: `drawn ${html}`, diagnostics: [{ level: 'warn', messageText: 'slow' }] });
  };

  it('draws a page and a part of a page, and keeps the status and the headers', async () => {
    const answer = await drawWith(draw)({}, () => Promise.resolve(page('<html lang="en"></html>')));
    expect([answer.status, answer.headers.get('x-own'), answer.headers.get('content-length')]).toEqual([404, 'kept', null]);
    expect(await answer.text()).toBe('drawn <html lang="en"></html>');
    await drawWith(draw)({}, () => Promise.resolve(page('<p>A part</p>')));
    expect(seen).toEqual([true, false]);
  });

  it('lets any other answer through as it is', async () => {
    const answer = page('{}', 'application/json');
    expect(await drawWith(draw)({}, () => Promise.resolve(answer))).toBe(answer);
  });

  it('fails when a component cannot be drawn, with the reason', async () => {
    await expect(drawWith(broken)({}, () => Promise.resolve(page('<html>')))).rejects.toThrow(/could not be drawn: no data/u);
  });
});
