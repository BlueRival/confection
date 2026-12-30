import { describe, expect, it } from 'vitest';
import { directivesOf, placed } from './template-names.ts';
import { partsOf, readTemplate } from './template.ts';

const messages = (source: string): readonly string[] => readTemplate(source).problems.map(({ line, message }) => `${line}: ${message}`);

describe('readTemplate', () => {
  it('gives the elements and the texts in their order, with their lines', () => {
    expect(readTemplate('<p class="lead">\n  Hello <b>you</b>\n</p>')).toEqual({
      problems: [],
      pieces: [
        { kind: 'open', tag: 'p', attributes: [{ name: 'class', value: 'lead' }], line: 1 },
        { kind: 'text', text: ' Hello ', line: 1 },
        { kind: 'open', tag: 'b', attributes: [], line: 2 },
        { kind: 'text', text: 'you', line: 2 },
        { kind: 'close', line: 2 },
        { kind: 'close', line: 3 },
      ],
    });
  });

  it('reads an attribute in either quotes, without quotes, and as a name alone', () => {
    const [input] = readTemplate(`<input type=email title="a > b" data-x='"' alt="" required>`).pieces;
    expect(input).toMatchObject({
      attributes: [
        { name: 'type', value: 'email' },
        { name: 'title', value: 'a > b' },
        { name: 'data-x', value: '"' },
        { name: 'alt', value: '' },
        { name: 'required', value: '', isOn: true },
      ],
    });
  });

  it('closes an element that holds nothing, and one that closes itself', () => {
    expect(readTemplate('<br><cf-icon name="x"/>').pieces.map(({ kind }) => kind)).toEqual(['open', 'close', 'open', 'close']);
  });

  it('leaves comments out, and gives characters for their codes', () => {
    const texts = readTemplate('<!-- <b> -->Fish &amp; chips &#8364;&#x20AC; &unknown;').pieces;
    expect(texts).toEqual([{ kind: 'text', text: 'Fish & chips \u20AC\u20AC &unknown;', line: 1 }]);
  });

  it('keeps a > and a < in quotes, over several lines, and reads a text that never ends in no noticeable time', () => {
    const { pieces, problems } = readTemplate('<p\n  title="a > b < c">x</p >');
    expect(problems).toEqual([]);
    expect(pieces).toEqual([
      { kind: 'open', tag: 'p', attributes: [{ name: 'title', value: 'a > b < c' }], line: 1 },
      { kind: 'text', text: 'x', line: 2 },
      { kind: 'close', line: 2 },
    ]);
    const start = performance.now();
    expect(readTemplate(`<p ${"a='".repeat(50_000)}`).problems.length).toBeGreaterThan(0);
    expect(performance.now() - start).toBeLessThan(500);
  });

  it('says what is not closed, what closes nothing, and what is no element', () => {
    expect(messages('<div>\n<p>a</div>')).toEqual([
      '2: </div> closes nothing: <p> of line 2 is still open',
      '1: <div> is never closed',
      '2: <p> is never closed',
    ]);
    expect(messages('</p>')).toEqual(['1: </p> closes nothing: no element is open']);
    expect(messages('1 < 2')).toEqual(['1: this < starts no element that can be read. In a text, write &lt;']);
  });
});

describe('partsOf', () => {
  it('takes a text apart into words and values', () => {
    expect(partsOf('Dear { person.name }, hello')).toEqual({
      parts: [{ words: 'Dear ' }, { path: ['person', 'name'] }, { words: ', hello' }],
      wrong: [],
    });
  });

  it('gives back what is no name of a value', () => {
    expect(partsOf('{a + b}{}').wrong).toEqual(['{a + b}', '{}']);
  });
});

describe('the attributes of the format', () => {
  it('are read apart from those of the element', () => {
    const [li] = readTemplate('<li each="topic in all.topics" if="!sent" on-cf-click="choose" class="x"></li>').pieces;
    expect(directivesOf(li?.kind === 'open' ? li.attributes : [])).toEqual({
      directives: {
        each: { name: 'topic', list: ['all', 'topics'] },
        condition: { path: ['sent'], off: true },
        listeners: [{ event: 'cf-click', does: 'choose' }],
        attributes: [{ name: 'class', value: 'x' }],
      },
      wrong: [],
    });
  });

  it('come back when they cannot be read', () => {
    const attributes = [
      { name: 'each', value: 'topics' },
      { name: 'if', value: 'a && b' },
    ];
    expect(directivesOf(attributes).wrong).toEqual([
      'each="topics" must read as each="topic in topics"',
      'if="a && b" must be the name of a value, with a ! before it for "not"',
    ]);
  });

  it('name the entries of the lists around each piece', () => {
    const { pieces } = readTemplate('<ul each="a in list"><li each="b in a.parts">x</li>y</ul>z');
    expect(placed(pieces).map(({ names }) => names)).toEqual([['a'], ['a', 'b'], ['a', 'b'], ['a'], ['a'], [], []]);
  });
});
