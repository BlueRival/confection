import { describe, expect, it } from 'vitest';
import { printMarkup, readMarkup, writeAttribute } from './markup.ts';
import type { Dialect } from './markup.ts';

// Writes everything as the HTML has it.
const AS_IT_IS: Dialect = { tag: (name) => name, attributes: (tag) => tag.attributes.map(writeAttribute), text: (text) => text, voidEnd: '>' };
const laidOut = (html: string): string => printMarkup(readMarkup(html), AS_IT_IS);

describe('reading HTML', () => {
  it('reads tags with their attributes, and texts as they are written', () => {
    expect(readMarkup('<input checked type="text">A &uarr; b<path d="M0 0"/></p>')).toEqual([
      {
        kind: 'open',
        tag: 'input',
        attributes: [
          { name: 'checked', value: null },
          { name: 'type', value: 'text' },
        ],
        alone: true,
      },
      { kind: 'text', text: 'A &uarr; b' },
      { kind: 'open', tag: 'path', attributes: [{ name: 'd', value: 'M0 0' }], alone: true },
      { kind: 'close', tag: 'p' },
    ]);
  });

  it('stops at what it does not know, and names the place', () => {
    expect(() => readMarkup('<b>a</b><!-- note -->')).toThrow('<!-- note -->');
    expect(() => laidOut('<b>a</b></p>')).toThrow('</p>');
  });
});

describe('laying HTML out', () => {
  it('puts elements on lines of their own, further in than the element that holds them', () => {
    expect(laidOut('<ul><li>One</li><li><b>Two</b></li></ul><hr>')).toBe('<ul>\n  <li>One</li>\n  <li>\n    <b>Two</b>\n  </li>\n</ul>\n<hr>');
  });

  it('never breaks a line that holds text, because the break would show as a space', () => {
    const line = '<p>Press <span><b>a</b><i>b</i></span>.</p>';
    expect(laidOut(line)).toBe(line);
    expect(laidOut('<b>a</b> + <b>b</b>')).toBe('<b>a</b> + <b>b</b>');
  });

  it('drops the line breaks of the HTML between elements, and makes one inside a text a space', () => {
    expect(laidOut('<div>\n  <p>one\n   two</p>\n\n</div>\n')).toBe('<div>\n  <p>one two</p>\n</div>');
    expect(laidOut('<p><b>a</b>\n<i>b</i> c</p>')).toBe('<p><b>a</b> <i>b</i> c</p>');
  });

  it('keeps an element with nothing in it on one line', () => {
    expect(laidOut('<div><cf-a></cf-a></div>')).toBe('<div>\n  <cf-a></cf-a>\n</div>');
  });

  it('gives each attribute a line when the tag is too long for one', () => {
    const [one, two] = ['x'.repeat(60), 'y'.repeat(60)];
    expect(laidOut(`<div><a b="${one}" c="${two}">t</a></div>`)).toBe(`<div>\n  <a\n    b="${one}"\n    c="${two}"\n  >t</a>\n</div>`);
  });

  it('asks the kind of code how to write each thing', () => {
    const loud: Dialect = {
      tag: (name) => name.toUpperCase(),
      attributes: (tag) => tag.attributes.map(({ name }) => `[${name}]`),
      text: (text) => `(${text})`,
      voidEnd: ' />',
    };
    expect(printMarkup(readMarkup('<p id="a">x<br></p>'), loud, 1)).toBe('  <P [id]>(x)<BR /></P>');
  });
});
