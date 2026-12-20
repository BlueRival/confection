// The text part of an email: what a person reads who sees no HTML.
import { describe, expect, it } from 'vitest';
import { toPlainText } from './plain-text.ts';

describe('the plain text of an email', () => {
  it('underlines a heading, and sets each paragraph apart', () => {
    expect(
      toPlainText(
        '<html><head><title>No</title></head><body><style>p{}</style><h1>Your  <b>order</b></h1><p>One<br>two</p>\n<p>Three</p></body></html>',
      ),
    ).toBe('Your order\n----------\n\nOne\ntwo\n\nThree\n');
  });

  it('numbers an ordered list, marks the items of the other, and hangs a line that wraps under its item', () => {
    const long = 'word '.repeat(16).trim();
    expect(toPlainText(`<ol><li>First</li><li>${long}</li></ol><ul><li>Dot</li></ul>`)).toBe(
      `1. First\n2. ${'word '.repeat(14).trim()}\n   word word\n\n- Dot\n`,
    );
  });

  it('wraps a line at 72 characters, and keeps a longer address whole', () => {
    const address = `https://example.com/${'a'.repeat(80)}`;
    const lines = toPlainText(`<p>${'word '.repeat(20)}${address} end</p>`)
      .trimEnd()
      .split('\n');
    expect(lines).toEqual(['word '.repeat(14).trim(), 'word '.repeat(6).trim(), address, 'end']);
  });

  it('writes a link with its address, a button on two lines, and an address once', () => {
    const html =
      '<p><a href="https://example.com/a?b=1&amp;c=2">Read</a> or <a class="x" href="mailto:help@example.com">help@example.com</a></p><a data-button href="https://example.com/go">Open</a>';
    expect(toPlainText(html)).toBe('Read (https://example.com/a?b=1&c=2) or help@example.com\n\nOpen:\nhttps://example.com/go\n');
  });

  it('writes a row of a table as a label and its value', () => {
    expect(toPlainText('<table><tr>\n<th scope="row">Order</th>\n<td>12</td></tr><tr><th>Status</th><td>Sent</td></tr></table>')).toBe(
      'Order: 12\nStatus: Sent\n',
    );
  });

  it('keeps what a person wrote, signs of the markup included, wherever it stands', () => {
    const text = 'a &lt;b&gt; &amp;amp; R&amp;D&#39;s';
    const read = `a <b> &amp; R&D's`;
    // More HTML follows, because a sign that is taken for markup swallows what comes after it.
    const readFrom = (html: string): string => toPlainText(`${html}<p>End</p>`);
    expect(readFrom(`<p>${text}</p>`)).toBe(`${read}\n\nEnd\n`);
    expect(readFrom(`<h2>${text}</h2>`)).toBe(`${read}\n${'-'.repeat(read.length)}\n\nEnd\n`);
    expect(readFrom(`<p><a href="/x">${text}</a></p>`)).toBe(`${read} (/x)\n\nEnd\n`);
    expect(readFrom(`<table><tr><th>${text}</th><td>${text}</td></tr></table>`)).toContain(`${read}: ${read}\n`);
    expect(readFrom(`<!--text:only\n${text}\n-->`)).toContain(`${read}\n`);
  });

  it('leaves out what is only for the HTML part, and keeps the lines of what is only for the text part', () => {
    expect(toPlainText('<p>A</p><!--text:skip--><p>No</p><!--/text:skip--><!-- no --><!--text:only\nOne: 1\nTwo: 2\n--><p>B</p>')).toBe(
      'A\n\nOne: 1\nTwo: 2\nB\n',
    );
  });

  it('leaves out a comment or a script that removing another one puts together', () => {
    expect(toPlainText('<p>A<!<!---->-- no -->B</p><scr<script></script>ipt>no</script><p>C</p>')).toBe('AB\n\nC\n');
  });
});
