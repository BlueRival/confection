// The colors of code: each language with the pieces a reader tells apart, and the promise that the pieces joined are the code.
import { describe, expect, it } from 'vitest';
import { syntaxPieces } from './syntax.ts';

// The colored pieces as "kind text", with the line breaks of a piece as spaces.
function painted(code: string, language: string): string[] {
  const pieces = syntaxPieces(code, language);
  expect(pieces.map((piece) => piece.text).join('')).toBe(code);
  return pieces.filter((piece) => piece.kind !== null && piece.kind !== 'punctuation').map((piece) => `${piece.kind ?? ''} ${piece.text}`);
}

describe('the colors of code', () => {
  it('paint a script: words of the language, calls, properties, texts, and numbers', () => {
    expect(painted(`// total\nconst price = await cart.sum(0x1f, 'a\\'b', .5e3);\n/* end */ return this.name;`, 'ts')).toEqual([
      'comment // total',
      'keyword const',
      'keyword await',
      'function sum',
      'number 0x1f',
      `string 'a\\'b'`,
      'number .5e3',
      'comment /* end */',
      'keyword return',
      'keyword this',
      'property name',
    ]);
  });

  it('paint the script inside a template string, braces and another template string included', () => {
    expect(painted('`Hi ${user.name({ id: 1 })} \\` ${`in ${2}`}!`;', 'js')).toEqual([
      'string `Hi ',
      'function name',
      'number 1',
      'string  \\` ',
      'string `in ',
      'number 2',
      'string `',
      'string !`',
    ]);
  });

  it('paint a tag in a script, and take a sign that compares for what it is', () => {
    expect(painted('if (a < b) return <List size={3} title="x"><b>{item.id}</b><br/></List>;\nconst c = 4;', 'tsx')).toEqual([
      'keyword if',
      'keyword return',
      'tag List',
      'attribute size',
      'number 3',
      'attribute title',
      'string "x"',
      'tag b',
      'property id',
      'tag b',
      'tag br',
      'tag List',
      'keyword const',
      'number 4',
    ]);
  });

  it('paint a page, with the script and the style inside it', () => {
    const page =
      '<!-- top -->\n<p class="a" @click=\'go\'>1 {{ user.name }} {{ user.age }}</p>\n<script>let n = 1 < 2;</script>\n<style>a { top: 2px }</style><br>';
    expect(painted(page, 'html')).toEqual([
      'comment <!-- top -->',
      'tag p',
      'attribute class',
      'string "a"',
      'attribute @click',
      `string 'go'`,
      'property name',
      'property age',
      'tag p',
      'tag script',
      'keyword let',
      'number 1',
      'number 2',
      'tag script',
      'tag style',
      'property top',
      'number 2px',
      'tag style',
      'tag br',
    ]);
  });

  it('paint a line of attributes that stands without its tag', () => {
    expect(painted('class="icon" hidden', 'html')).toEqual(['attribute class', 'string "icon"']);
  });

  it('leave the quotes and the braces in a sentence as text', () => {
    expect(painted('<p>Say "yes" or a="b" }} now</p>', 'html')).toEqual(['tag p', 'tag p']);
    expect(painted('<p>a="b"</p>', 'html')).toEqual(['tag p', 'tag p']);
    expect(painted('x = <p>a="b"</p>;', 'tsx')).toEqual(['tag p', 'tag p']);
  });

  it('paint a stylesheet, and tell a property from a selector', () => {
    expect(painted('@media (width > 40em) {\n  a:hover { color: var(--ink, #fff) !important; /* b */ margin: -1.5rem; }\n}', 'css')).toEqual([
      'keyword @media',
      'number 40em',
      'property color',
      'function var',
      'property --ink',
      'number #fff',
      'keyword !important',
      'comment /* b */',
      'property margin',
      'number -1.5rem',
    ]);
  });

  it('paint data: the names, and the values by what they are', () => {
    expect(painted('{ "id": -1.5e3, "on": true, "say": "a \\"b\\"", "none": [null] }', 'json')).toEqual([
      'property "id"',
      'number -1.5e3',
      'property "on"',
      'keyword true',
      'property "say"',
      'string "a \\"b\\""',
      'property "none"',
      'keyword null',
    ]);
    expect(painted('# list\nname: web\nport: 80\n"a b": \'c\'\nlive: true\nitems:\n  - one#two', 'yaml')).toEqual([
      'comment # list',
      'property name',
      'property port',
      'number 80',
      'property "a b"',
      `string 'c'`,
      'property live',
      'keyword true',
      'property items',
    ]);
  });

  it('paint a command, what follows it, and the next command', () => {
    expect(painted('MODE=dev tool run --all "a b" | sort -r > out.txt # why\ncd \\\n  home', 'shell')).toEqual([
      'function tool',
      'attribute --all',
      'string "a b"',
      'function sort',
      'attribute -r',
      'comment # why',
      'function cd',
    ]);
  });

  it('paint only the lines with a prompt when a command is shown with its answer', () => {
    expect(painted('$ tool list\nname size\n$ tool stop', 'console')).toEqual(['function tool', 'function tool']);
  });

  it('end a text that is never closed with its line, so the rest of the code keeps its colors', () => {
    expect(painted(`say('oops\nreturn 1`, 'js')).toEqual(['function say', `string 'oops`, 'keyword return', 'number 1']);
  });

  it('leave code alone in a language with no name here, and take nothing for an empty code', () => {
    expect(syntaxPieces('const a = 1;', 'cobol')).toEqual([{ text: 'const a = 1;', kind: null }]);
    expect(syntaxPieces(null, 'js')).toEqual([]);
  });

  it('come to an end for code that is cut off anywhere, in every language', () => {
    const code = '<a b="{{ c }}">{`${<i x={y}>{z}</i>}`}</a><script>"\\\n/*</script><style>@a{b:c(--d;}</style>$ e\\\n- "f": |\n';
    for (const language of ['html', 'tsx', 'css', 'json', 'shell', 'yaml']) {
      for (let end = 0; end <= code.length; end++) {
        painted(code.slice(0, end), language);
      }
    }
  });

  it('paint the script between double braces in the text of a page, and leave braces that are never closed as text', () => {
    expect(painted('<p>{{ y.run( {{ z.go(</p>', 'html')).toEqual(['tag p', 'tag p']);
    expect(painted('<p>{{ x.go() }} {{ y.run(</p>', 'html')).toEqual(['tag p', 'function go', 'tag p']);
  });

  it('take a single brace in the text of a page as text, and keep the tag after it colored', () => {
    expect(painted('<p>a { b</p>', 'html')).toEqual(['tag p', 'tag p']);
  });

  it('end a tag that is cut off by the next tag, so the next tag keeps its colors', () => {
    expect(painted('<a <b>x</b>', 'html')).toEqual(['tag a', 'tag b', 'tag b']);
  });

  it('paint a command with a quoted text, a command inside $( ), and a command after &&, and take a dollar sign inside a line for text', () => {
    expect(painted("echo 'x y' && ls $(pwd)", 'shell')).toEqual(['function echo', `string 'x y'`, 'function ls', 'function pwd']);
    expect(painted('echo a $ b', 'shell')).toEqual(['function echo']);
  });
});
