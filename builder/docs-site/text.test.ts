import { describe, expect, it } from 'vitest';
import { inlineHtml, textHtml } from './text.ts';

const flat = (html: string): string => html.replaceAll('\n', '');

const link = (text: string): string =>
  `<a href="https://a.test/b" target="_blank" rel="noopener">${text}<span class="cf-visually-hidden-text"> (opens in a new tab)</span></a>`;

const addressOf = (name: string): string | null => (name === 'link' ? 'link.html' : null);

describe('a text as HTML', () => {
  it('shows every letter as it is written', () => {
    expect(textHtml('Use <b> & "quotes".')).toBe('<p>Use &lt;b&gt; &amp; &quot;quotes&quot;.</p>');
  });
  it('joins the lines of a paragraph, and an empty line ends it', () => {
    expect(flat(textHtml('One\ntwo\n\nThree'))).toBe('<p>One two</p><p>Three</p>');
  });
  it('makes a name in backticks a link when it has a page', () => {
    expect(inlineHtml('`link` or `<a>`', addressOf)).toBe(
      '<a href="link.html"><code class="cf-inline-code">link</code></a> or <code class="cf-inline-code">&lt;a&gt;</code>',
    );
  });
  it('opens a link that leaves the site in a new tab, and says so', () => {
    expect(inlineHtml('See https://a.test/b.')).toBe(`See ${link('https://a.test/b')}.`);
    expect(inlineHtml('[the page](https://a.test/b)')).toBe(link('the page'));
  });
  it('shows the words between two pairs of stars in bold', () => {
    expect(inlineHtml('- **Typed:** each <one>, and `code`')).toBe(
      '- <strong>Typed:</strong> each &lt;one&gt;, and <code class="cf-inline-code">code</code>',
    );
  });
  it('puts each kind of list in a list of its own', () => {
    expect(flat(textHtml('- a\n- b\n  goes on\n1. c\n\nd'))).toBe('<ul><li>a</li><li>b goes on</li></ul><ol><li>c</li></ol><p>d</p>');
  });
  it('puts a list inside the item above it', () => {
    expect(flat(textHtml('1. a\n  - b\n  - c\n2. d'))).toBe('<ol><li>a<ul><li>b</li><li>c</li></ul></li><li>d</li></ol>');
    expect(flat(textHtml('- a\n  - b\n\nc'))).toBe('<ul><li>a<ul><li>b</li></ul></li></ul><p>c</p>');
  });
  it('opens the list that comes after a nested list', () => {
    expect(flat(textHtml('- a\n  - b\n1. c'))).toBe('<ul><li>a<ul><li>b</li></ul></li></ul><ol><li>c</li></ol>');
    expect(flat(textHtml('  - a\n- b'))).toBe('<ul><li>a</li></ul><ul><li>b</li></ul>');
  });
  it('keeps code as it is, in the colors of its language', () => {
    expect(textHtml('```sh\n# not a heading\n\n- not a list\n```')).toBe(
      '<cf-code-block language="Shell" syntax="shell" max-lines="24"># not a heading\n\n- not a list</cf-code-block>',
    );
  });
  it('gives a heading its level and an id', () => {
    expect(textHtml('## What a build contains')).toBe(
      '<h2 id="what-a-build-contains" class="cf-heading cf-heading--headline-md">What a build contains</h2>',
    );
  });
});
