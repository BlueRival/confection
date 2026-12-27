// The line breaks and indents of the HTML that the browser of a library shows.
import { describe, expect, it } from 'vitest';
import { formatHtml } from './format-html.ts';

const lines = (...all: readonly string[]): string => all.join('\n');

describe('the format of HTML', () => {
  it('keeps a short element with text on one line', () => {
    expect(formatHtml('<x-button disabled>Save</x-button>')).toBe('<x-button disabled>Save</x-button>');
  });

  it('gives each element in an element a line of its own, one step further in', () => {
    expect(formatHtml('<div><h2>Team</h2><ul><li>Ada</li><li>Lin</li></ul></div>')).toBe(
      lines('<div>', '  <h2>Team</h2>', '  <ul>', '    <li>Ada</li>', '    <li>Lin</li>', '  </ul>', '</div>'),
    );
  });

  it('gives each attribute a line when the tag is longer than a line', () => {
    const long = 'A label that is long enough to fill most of a line';
    expect(formatHtml(`<x-field label="${long}" name="first" hint="Short"></x-field>`)).toBe(
      lines('<x-field', `  label="${long}"`, '  name="first"', '  hint="Short"', '></x-field>'),
    );
  });

  it('breaks long text between words, and never in a tag', () => {
    const word = 'word '.repeat(14).trim();
    expect(formatHtml(`<p>${word} <a href="#a" title="one two three">a link</a> and more</p>`)).toBe(
      lines('<p>', `  ${word}`, '  <a href="#a" title="one two three">a link</a> and more', '</p>'),
    );
  });

  it('adds no space between text and an element that touch', () => {
    expect(formatHtml('<li>Read <strong>this</strong>, then<ul><li>One</li></ul></li>')).toBe(
      lines('<li>', '  Read <strong>this</strong>, then', '  <ul>', '    <li>One</li>', '  </ul>', '</li>'),
    );
  });

  it('keeps elements of text together that touch, with the spaces in them', () => {
    expect(formatHtml('<p><span>Page </span><span>2</span></p>')).toBe('<p><span>Page </span><span>2</span></p>');
    expect(formatHtml('<p>As said<x-note-ref to="1"></x-note-ref> before</p>')).toBe('<p>As said<x-note-ref to="1"></x-note-ref> before</p>');
  });

  it('knows the elements without an end, and those that end themselves', () => {
    expect(formatHtml('<form><input name="a"><hr /><img src="a.png" alt=""></form>')).toBe(
      lines('<form>', '  <input name="a">', '  <hr />', '  <img src="a.png" alt="">', '</form>'),
    );
  });

  it.each([
    ['pre', '<div><pre>a\n   b</pre></div>', lines('<div>', '  <pre>a', '   b</pre>', '</div>')],
    ['a code block', '<x-code-block>a\n   b</x-code-block>', '<x-code-block>a\n   b</x-code-block>'],
  ])('leaves every space of %s', (_, html, wanted) => {
    expect(formatHtml(html)).toBe(wanted);
  });

  it('gives each style and each rule of CSS a line', () => {
    expect(formatHtml('<style>.a{color:red;margin:0}@media print{.a{color:black}}</style>')).toBe(
      lines(
        '<style>',
        '  .a {',
        '    color: red;',
        '    margin: 0;',
        '  }',
        '  @media print {',
        '    .a {',
        '      color: black;',
        '    }',
        '  }',
        '</style>',
      ),
    );
  });

  it('keeps a comment, and signs in a value that look like tags', () => {
    expect(formatHtml('<div><!-- a > b --><x-a label="1 > 0"></x-a></div>')).toBe(
      lines('<div>', '  <!-- a > b -->', '  <x-a label="1 > 0"></x-a>', '</div>'),
    );
  });

  it.each(['<div><p>One</div>', '</div>', '<div', '', 'a < b'])('leaves HTML that is not complete as a person wrote it: %s', (html) => {
    expect(formatHtml(html)).toBe(html);
  });

  it('writes an empty element, and one with only a space in it, on one line', () => {
    expect(formatHtml('<div><x-a></x-a> <p> </p></div>')).toBe(lines('<div>', '  <x-a></x-a>', '  <p></p>', '</div>'));
  });

  it('gives an element of a library a longer line, because a space at its edge can show', () => {
    const button = `<x-button>Delete<span class="x-hidden"> the project with the name storefront-prod</span></x-button>`;
    expect(formatHtml(button)).toBe(button);
  });

  it('ends an element of a library on a line of its own when its content has lines', () => {
    expect(formatHtml('<p>See <x-card><h3>One</h3>Two</x-card> and more</p>')).toBe(
      lines('<p>', '  See', '  <x-card>', '    <h3>One</h3>', '    Two', '  </x-card>', '  and more', '</p>'),
    );
  });

  it('leaves CSS that is not complete as it is, and keeps a comment in it', () => {
    expect(formatHtml('<style>a{color:url(x</style>')).toBe(lines('<style>', '  a{color:url(x', '</style>'));
    expect(formatHtml('<style>a{/* b; */color:red}</style>')).toBe(lines('<style>', '  a {', '    /* b; */color:red;', '  }', '</style>'));
  });

  it('reads long text that is no HTML in no time', () => {
    const texts = ['<!--', '<a ', '<a "'].map((part) => part.repeat(20_000));
    const start = performance.now();
    expect(texts.map((text) => formatHtml(text) === text)).toEqual([true, true, true]);
    for (const part of ['/*', '(', 'a/', '\'"']) {
      expect(formatHtml(`<style>${part.repeat(20_000)}</style>`)).toContain(part.repeat(20_000));
    }
    expect(performance.now() - start).toBeLessThan(500);
  });

  it('changes nothing the second time', () => {
    const once = formatHtml('<div><p>Some <b>text</b></p><ul><li>One<ul><li>Two</li></ul></li></ul></div>');
    expect(formatHtml(once)).toBe(once);
  });
});
