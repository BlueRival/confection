// The colors of code, for the code block of the library (content/code-block) and every page that draws code. `syntaxPieces(code, language)` cuts the code into pieces, in order: `{ text, kind }`, where `kind` is the name of a color
// (comment, keyword, string, number, tag, attribute, property, function, punctuation) or null for text that has none. The texts of the pieces joined are the code,
// character for character, for every input, so a block of code can draw the pieces and still hold the exact code. Neighbours of the same kind are one piece.
//
// It is a small tokenizer of the library's own, so nothing is loaded and the colors are in the first draw of the page. A color never changes a size: the caller draws a piece as an
// inline span with a color and nothing else.
//
// How it stays fast and cannot loop: it scans forward with sticky expressions that each start at the position, so each piece costs the length of the piece. A language inside
// another (a script in a page, a template string, a tag in JSX) is a frame on an explicit stack, never a call into itself. A frame that must end at a known place (the
// script of a page ends at its closing tag, an interpolation at its closing braces) reads a view of the code that stops there, a slice, which costs no copy.
// Pure.

export const KINDS = ['comment', 'keyword', 'string', 'number', 'tag', 'attribute', 'property', 'function', 'punctuation'] as const;

export type Kind = (typeof KINDS)[number];

export interface SyntaxPiece {
  text: string;
  kind: Kind | null;
}

type ScanMode = 'markup' | 'script' | 'css' | 'json' | 'shell' | 'yaml';
type FrameMode = 'script' | 'template' | 'text' | 'tag' | 'json' | 'shell' | 'yaml' | 'css';

// A frame is the state of one language inside the code. Every frame holds every field, so a rule reads a field without a check; each kind of frame uses its own.
interface Frame {
  mode: FrameMode;
  view: string;
  // script
  depth: number;
  braced: boolean;
  value: boolean;
  dot: boolean;
  // css
  atRule: boolean;
  inValue: boolean;
  expectProp: boolean;
  // text and tag
  jsx: boolean;
  noInterpolation: boolean;
  fragment: number;
  closing: boolean;
  name: string | null;
  // shell
  prompted: boolean;
  command: boolean;
  bol: boolean;
  continued: boolean;
}

// What a rule answers: the kind of the text, null for no kind, or undefined when the rule does not apply here.
type Apply = (match: RegExpExecArray, frame: Frame, stack: Frame[], position: number) => Kind | null | undefined;
type Rule = [expression: RegExp, apply: Apply, zero?: boolean];

// The names of the languages, and the way each is scanned. A name no one lists is plain.
const NAMES: readonly (readonly [ScanMode, readonly string[]])[] = [
  ['markup', ['markup', 'html', 'xml', 'svg', 'vue']],
  ['script', ['script', 'js', 'javascript', 'mjs', 'ts', 'typescript', 'jsx', 'tsx']],
  ['css', ['css', 'scss']],
  ['json', ['json']],
  ['shell', ['shell', 'bash', 'sh', 'console']],
  ['yaml', ['yaml', 'yml']],
];
const MODE_OF = new Map(NAMES.flatMap(([mode, names]) => names.map((name): [string, ScanMode] => [name, mode])));

const words = (list: string): Set<string> => new Set(list.split(' '));
const KEYWORDS = words(
  'abstract as async await break case catch class const continue debugger declare default delete do else enum export extends finally for from function if implements import in instanceof interface let namespace new of private protected public readonly return static super switch this throw try typeof var void while with yield true false null undefined',
);
// These end a value, so a "<" after them is a comparison. Every other keyword (return, typeof, in, ...) is followed by a value.
const VALUE_WORDS = words('this super true false null undefined');

const sticky = (source: string, flags = ''): RegExp => new RegExp(source, `uy${flags}`);
// A quoted text on one line, with escapes. It also ends at the end of the line, so a quote that never closes colors one line, not the rest of the code.
const quoted = (quote: string): RegExp => sticky(`${quote}[^${quote}\\\\\\n]*(?:\\\\[\\s\\S][^${quote}\\\\\\n]*)*${quote}?`);
const DOUBLE = quoted('"');
const SINGLE = quoted("'");
const BLOCK_COMMENT = sticky('/\\*[\\s\\S]*?(?:\\*/|$)');
const SPACE = sticky('\\s+');
const ANY = sticky('[\\s\\S]');

// A rule is [expression, what to do, zero]. `what` gets (match, frame, stack, position) and answers the kind of the text, or undefined when the rule does not apply here.
// A rule with `zero` set may match no text (a lookahead that changes the frames); every other rule that matches no text is skipped.
const kindIs =
  (kind: Kind | null): Apply =>
  () =>
    kind;
const plain = kindIs(null);

const frame = (mode: FrameMode, view: string, state: Partial<Frame> = {}): Frame => ({
  mode,
  view,
  depth: 0,
  braced: false,
  value: false,
  dot: false,
  atRule: false,
  inValue: false,
  expectProp: false,
  jsx: false,
  noInterpolation: false,
  fragment: 0,
  closing: false,
  name: null,
  prompted: false,
  command: false,
  bol: false,
  continued: false,
  ...state,
});
const scriptFrame = (view: string, braced: boolean): Frame => frame('script', view, { depth: 0, braced, value: true, dot: false });
const cssFrame = (view: string): Frame => frame('css', view, { atRule: false, inValue: false, expectProp: true });
const textFrame = (view: string, jsx: boolean): Frame => frame('text', view, { jsx, depth: 0, noInterpolation: false, fragment: 0 });
const tagFrame = (view: string, jsx: boolean, closing: boolean): Frame => frame('tag', view, { jsx, closing, name: null });

// The frame on top of the stack. A stack is never empty while the code is scanned.
const topOf = (stack: readonly Frame[]): Frame => {
  const top = stack.at(-1);
  if (top === undefined) {
    throw new TypeError('The stack of frames is empty');
  }
  return top;
};

// ---- script
const WORD = '[\\p{ID_Start}$_][\\p{ID_Continue}$\\u200c\\u200d]*';
const NUMBER = '(?:0[xX][\\da-fA-F_]+|0[bB][01_]+|0[oO][0-7_]+|(?:\\d[\\d_]*(?:\\.[\\d_]*)?|\\.\\d[\\d_]*)(?:[eE][+-]?\\d+)?)n?';

const scriptValue = (f: Frame, value: boolean): void => {
  f.value = value;
  f.dot = false;
};

const SCRIPT: Rule[] = [
  [SPACE, plain],
  [sticky('//[^\\n]*'), kindIs('comment')],
  [BLOCK_COMMENT, kindIs('comment')],
  [DOUBLE, (m, f) => (scriptValue(f, false), 'string')],
  [SINGLE, (m, f) => (scriptValue(f, false), 'string')],
  [
    sticky('`'),
    (m, f, stack) => {
      scriptValue(f, false);
      stack.push(frame('template', f.view));
      return 'string';
    },
  ],
  // A tag where a value may start (not after a name, a number, or a closing bracket, where "<" compares) is JSX: the tag has its own frame.
  [
    sticky('(?=<(?:[A-Za-z>]|/(?=[A-Za-z>])))'),
    (m, f, stack) => {
      if (!f.value) {
        return undefined;
      }
      stack.push(textFrame(f.view, true));
      return null;
    },
    true,
  ],
  [sticky('<[=<]*'), (m, f) => (scriptValue(f, true), 'punctuation')],
  [sticky(NUMBER), (m, f) => (scriptValue(f, false), 'number')],
  [sticky(`\\??\\.(?=${WORD}|#)`), (m, f) => ((f.value = true), (f.dot = true), 'punctuation')],
  [
    sticky(WORD),
    (m, f, stack, at) => {
      const word = m[0];
      const call = f.view[at + word.length] === '(';
      const kind = call && (f.dot || !KEYWORDS.has(word)) ? 'function' : f.dot ? 'property' : KEYWORDS.has(word) ? 'keyword' : null;
      scriptValue(f, KEYWORDS.has(word) && !f.dot && !VALUE_WORDS.has(word));
      return kind;
    },
  ],
  [
    sticky('\\{'),
    (m, f) => {
      f.depth += 1;
      scriptValue(f, true);
      return 'punctuation';
    },
  ],
  [
    sticky('\\}'),
    (m, f, stack) => {
      if (f.depth > 0) {
        f.depth -= 1;
      } else if (f.braced) {
        stack.pop();
      }
      scriptValue(f, false);
      return 'punctuation';
    },
  ],
  [sticky('[-+*/%=>!&|^~?:,;@#.()[\\]]+'), (m, f) => (scriptValue(f, !/[)\]]$/.test(m[0])), 'punctuation')],
  [ANY, plain],
];

// ---- template string: the text is a string, and ${ ... } holds script
const TEMPLATE: Rule[] = [
  [
    sticky('`'),
    (m, f, stack) => {
      stack.pop();
      return 'string';
    },
  ],
  [
    sticky('\\$\\{'),
    (m, f, stack) => {
      stack.push(scriptFrame(f.view, true));
      return 'punctuation';
    },
  ],
  [sticky('[^`\\\\$]+'), kindIs('string')],
  [sticky('\\\\[\\s\\S]'), kindIs('string')],
  [ANY, kindIs('string')],
];

// ---- markup and JSX
// What ends the script or the style of a page: its closing tag. The view of the frame stops there.
const ENDS: Record<'script' | 'style', RegExp> = { script: /<\/script/gi, style: /<\/style/gi };
const endOf = (name: 'script' | 'style', view: string, from: number): number => {
  const end = ENDS[name];
  end.lastIndex = from;
  return end.exec(view)?.index ?? view.length;
};

// The end of a tag: the frame of the tag goes, and its parent learns what the tag was. In JSX the element ends when its tags are balanced.
function endTag(m: RegExpExecArray, f: Frame, stack: Frame[], at: number): Kind {
  stack.pop();
  const parent = topOf(stack);
  const selfClosing = m[0] !== '>';
  if (parent.jsx) {
    parent.depth += f.closing ? -1 : selfClosing ? 0 : 1;
    if (parent.depth <= 0 && stack.length > 1) {
      stack.pop();
      scriptValue(topOf(stack), false);
    }
  } else if (!f.closing && !selfClosing) {
    const name = f.name?.toLowerCase();
    if (name === 'script' || name === 'style') {
      const view = f.view.slice(0, endOf(name, f.view, at + m[0].length));
      stack.push(name === 'script' ? scriptFrame(view, false) : cssFrame(view));
    }
  }
  return 'punctuation';
}

const TEXT: Rule[] = [
  [sticky('<!--[\\s\\S]*?(?:-->|$)'), kindIs('comment')],
  [sticky('<[/!?]?(?=[A-Za-z])'), (m, f, stack) => (f.jsx ? undefined : (stack.push(tagFrame(f.view, false, m[0] === '</')), 'punctuation'))],
  [sticky('</?(?=[A-Za-z>])'), (m, f, stack) => (f.jsx ? (stack.push(tagFrame(f.view, true, m[0] === '</')), 'punctuation') : undefined)],
  [
    sticky('\\{'),
    (m, f, stack) => {
      if (f.jsx) {
        stack.push(scriptFrame(f.view, true));
        return 'punctuation';
      }
      return undefined;
    },
  ],
  // {{ ... }} in the text of a page: the script between the braces is a view that stops at the closing braces.
  [
    sticky('\\{\\{'),
    (m, f, stack, at) => {
      if (f.jsx || f.noInterpolation) {
        return undefined;
      }
      const end = f.view.indexOf('}}', at + 2);
      f.noInterpolation = end < 0;
      if (end < 0) {
        return undefined;
      }
      stack.push(scriptFrame(f.view.slice(0, end), false));
      return 'punctuation';
    },
  ],
  [sticky('\\}\\}'), (m, f) => (f.jsx ? undefined : 'punctuation')],
  // A line of attributes with no tag (a fence of a written page shows one, such as class="cf-icon"): the name, the equal sign, and the value, at the start of a run of text.
  [
    sticky('[A-Za-z_:@#*][\\w:.@#*-]*(?==["\'])'),
    (m, f, stack, at) => (f.jsx || (at > 0 && !/\s/.test(f.view.charAt(at - 1))) ? undefined : ((f.fragment = 1), 'attribute')),
  ],
  [sticky('=(?=["\'])'), (m, f) => (f.fragment === 1 ? ((f.fragment = 2), 'punctuation') : undefined)],
  [sticky('"[^"\\n]*"?|\'[^\'\\n]*\'?'), (m, f) => (f.fragment === 2 ? ((f.fragment = 0), 'string') : undefined)],
  [sticky('[^<{}]+'), plain],
  [ANY, plain],
];

const NAME = sticky('[A-Za-z_][\\w:.-]*');
const TAG: Rule[] = [
  [SPACE, plain],
  [NAME, (m, f) => (f.name === null ? ((f.name = m[0]), 'tag') : undefined)],
  [sticky('/?>|\\?>'), endTag],
  [sticky('(?=<[A-Za-z])'), (m, f, stack) => (stack.pop(), null), true],
  [sticky('='), kindIs('punctuation')],
  [sticky('"[^"]*"?'), kindIs('string')],
  [sticky("'[^']*'?"), kindIs('string')],
  [
    sticky('\\{'),
    (m, f, stack) => {
      if (!f.jsx) {
        return undefined;
      }
      stack.push(scriptFrame(f.view, true));
      return 'punctuation';
    },
  ],
  // An attribute is any run that is not a quote, an angle bracket, a slash, an equal sign: also :label @click v-if [label] (click) *ngIf #ref.
  [sticky('[^\\s"\'<>/={]+'), kindIs('attribute')],
  [ANY, plain],
];

// ---- css
const DECLARATION = sticky('-{0,2}[A-Za-z_][\\w-]*(?=[ \\t\\r\\n]*:(?!:)[^;{}]*(?:[;}]|$))');
const inValue = (f: Frame): boolean => f.inValue || f.atRule;
// A rule that only applies where a value is written (after a property, or in an at-rule).
const valueRule = (source: string, kind: Kind): Rule => [sticky(source), (m, f) => (inValue(f) ? kind : undefined)];
const statementEnd: Apply = (m, f) => {
  f.inValue = false;
  f.atRule = false;
  f.expectProp = true;
  return 'punctuation';
};
const CSS_HEAD: Rule[] = [
  [SPACE, plain],
  [BLOCK_COMMENT, kindIs('comment')],
];
const CSS: Rule[] = [
  ...CSS_HEAD,
  [DOUBLE, kindIs('string')],
  [SINGLE, kindIs('string')],
  [
    sticky('@[\\w-]+'),
    (m, f) => {
      f.atRule = true;
      return 'keyword';
    },
  ],
  [sticky('[{};]'), statementEnd],
  valueRule('--[\\w-]+', 'property'),
  valueRule('[-+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:[eE][+-]?\\d+)?(?:[A-Za-z%]+)?', 'number'),
  valueRule('#[\\da-fA-F]{3,8}(?![\\w-])', 'number'),
  valueRule('-?[A-Za-z_][\\w-]*(?=\\()', 'function'),
  valueRule('!\\s*important', 'keyword'),
  [sticky('-?[A-Za-z_][\\w-]*'), plain],
  valueRule('[:,()/]', 'punctuation'),
  [ANY, plain],
];
// At the start of a statement a name followed by a colon is a property (and the lookahead tells it from a selector such as a:hover { ).
// The start of the statement ends with the first token that is not a space or a comment.
const CSS_START: Rule[] = [
  ...CSS_HEAD,
  [
    DECLARATION,
    (m, f) => {
      f.expectProp = false;
      f.inValue = true;
      return 'property';
    },
  ],
  [
    sticky('(?=[\\s\\S])'),
    (m, f) => {
      f.expectProp = false;
      return undefined;
    },
    true,
  ],
  ...CSS,
];

// ---- json
const JSON_RULES: Rule[] = [
  [SPACE, plain],
  [sticky('"[^"\\\\\\n]*(?:\\\\[\\s\\S][^"\\\\\\n]*)*"(?=[ \\t\\r\\n]*:)'), kindIs('property')],
  [DOUBLE, kindIs('string')],
  [sticky('-?\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?'), kindIs('number')],
  [sticky('(?:true|false|null)(?![\\w])'), kindIs('keyword')],
  [sticky('[{}[\\],:]'), kindIs('punctuation')],
  [sticky('[A-Za-z_][\\w-]*'), plain],
  [ANY, plain],
];

// ---- shell
// A prompt block (a line starts with "$ ") has output lines too: only the commands after a prompt have a first word.
const COMMAND_OPERATORS = sticky('&&|\\|\\||[|;&(]');
const shellEnds = (f: Frame, command: boolean): void => {
  f.bol = false;
  f.command = command;
};
const SHELL: Rule[] = [
  [sticky('[ \\t]+'), plain],
  [
    sticky('\\\\(?=\\r?\\n)'),
    (m, f) => {
      f.continued = true;
      return 'punctuation';
    },
  ],
  [
    sticky('\\r?\\n'),
    (m, f) => {
      f.bol = true;
      f.command = f.continued ? f.command : !f.prompted;
      f.continued = false;
      return null;
    },
  ],
  [
    sticky('\\$ '),
    (m, f) => {
      if (!f.bol) {
        return undefined;
      }
      shellEnds(f, true);
      return 'punctuation';
    },
  ],
  [sticky('#[^\\n]*'), (m, f) => (shellEnds(f, f.command), 'comment')],
  [DOUBLE, (m, f) => (shellEnds(f, false), 'string')],
  [sticky("'[^'\\n]*'?"), (m, f) => (shellEnds(f, false), 'string')],
  [sticky('\\$\\('), (m, f) => (shellEnds(f, true), 'punctuation')],
  [COMMAND_OPERATORS, (m, f) => (shellEnds(f, true), 'punctuation')],
  [sticky('\\d?(?:>>?|<<?)&?\\d?|\\)'), (m, f) => (shellEnds(f, false), 'punctuation')],
  [sticky('--?[A-Za-z0-9][\\w-]*'), (m, f) => (f.command ? undefined : (shellEnds(f, false), 'attribute'))],
  [
    sticky('[^\\s"\'|&;()<>\\\\]+'),
    (m, f) => {
      const assignment = f.command && m[0].includes('=');
      const kind = f.command && !assignment ? 'function' : null;
      shellEnds(f, assignment);
      return kind;
    },
  ],
  [ANY, (m, f) => (shellEnds(f, f.command), null)],
];

// ---- yaml
const KEY_END = '(?=[ \\t]*:(?:[ \\t]|\\r?\\n|$))';
const YAML: Rule[] = [
  [SPACE, plain],
  [sticky('#[^\\n]*'), (m, f, stack, at) => (at === 0 || /\s/.test(f.view.charAt(at - 1)) ? 'comment' : undefined)],
  [sticky('-(?=[ \\t]|$)'), kindIs('punctuation')],
  [sticky(`"[^"\\\\\\n]*(?:\\\\[\\s\\S][^"\\\\\\n]*)*"${KEY_END}`), kindIs('property')],
  [sticky(`'[^'\\n]*'${KEY_END}`), kindIs('property')],
  [sticky(`[\\w.@$/-]+${KEY_END}`), kindIs('property')],
  [DOUBLE, kindIs('string')],
  [SINGLE, kindIs('string')],
  [sticky('(?:true|false|null)(?![\\w.-])'), kindIs('keyword')],
  [sticky('-?\\d+(?:\\.\\d+)?(?![\\w.-])'), kindIs('number')],
  [sticky(':(?=[ \\t]|$)|[[\\]{},]|[|>][-+]?(?=[ \\t]*$)', 'm'), kindIs('punctuation')],
  [sticky('[^\\s,[\\]{}"\'#:]+'), plain],
  [ANY, plain],
];

const RULES: Record<FrameMode, Rule[]> = {
  script: SCRIPT,
  template: TEMPLATE,
  text: TEXT,
  tag: TAG,
  json: JSON_RULES,
  shell: SHELL,
  yaml: YAML,
  css: CSS,
};
const rulesOf = (f: Frame): Rule[] => (f.mode === 'css' && f.expectProp ? CSS_START : RULES[f.mode]);

const START: Record<ScanMode, (view: string) => Frame> = {
  markup: (view) => textFrame(view, false),
  script: (view) => scriptFrame(view, false),
  css: cssFrame,
  json: (view) => frame('json', view),
  yaml: (view) => frame('yaml', view),
  shell: (view) => {
    const prompted = /^[ \t]*\$ /m.test(view);
    return frame('shell', view, { prompted, command: !prompted, bol: true, continued: false });
  },
};

type Range = [start: number, end: number, kind: Kind | null];

// Ranges of the code as [start, end, kind], each starting where the one before ends. Neighbours of the same kind are one range.
function scan(code: string, mode: ScanMode): Range[] {
  const ranges: Range[] = [];
  const paint = (start: number, end: number, kind: Kind | null): void => {
    const last = ranges.at(-1);
    if (last && last[2] === kind) {
      last[1] = end;
    } else {
      ranges.push([start, end, kind]);
    }
  };
  const stack = [START[mode](code)];
  // Every step either moves on or changes the stack, and a frame that opens another one without moving on ends with a step that moves. This limit is the net under that
  // argument: input that would still stall is cut off as plain text, so nothing loops.
  let steps = 0;
  const limit = 8 * code.length + 64;
  let pos = 0;
  while (pos < code.length) {
    const top = topOf(stack);
    if (pos >= top.view.length && stack.length > 1) {
      stack.pop();
      continue;
    }
    if (++steps > limit) {
      paint(pos, code.length, null);
      break;
    }
    for (const [expression, apply, zero] of rulesOf(top)) {
      expression.lastIndex = pos;
      const m = expression.exec(top.view);
      if (!m || (m[0].length === 0 && !zero)) {
        continue;
      }
      const kind = apply(m, top, stack, pos);
      if (kind === undefined) {
        continue;
      }
      if (m[0].length > 0) {
        paint(pos, pos + m[0].length, kind);
      }
      pos += m[0].length;
      break;
    }
  }
  return ranges;
}

export function syntaxPieces(code: string | null | undefined, language: string | null | undefined): SyntaxPiece[] {
  const text = typeof code === 'string' ? code : String(code ?? '');
  const mode = MODE_OF.get(
    String(language ?? '')
      .trim()
      .toLowerCase(),
  );
  if (mode === undefined) {
    return [{ text, kind: null }];
  }
  return scan(text, mode).map(([start, end, kind]) => ({ text: text.slice(start, end), kind }));
}
