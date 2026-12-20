// Makes the text/plain part of an email from its HTML. Markers in the HTML steer it:
//   <!--text:skip-->...<!--/text:skip-->   left out of the plain-text version
//   <!--text:only ... -->                  written into the plain-text version only

const ENTITIES: Readonly<Record<string, string>> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const WIDTH = 72;

const decode = (text: string): string =>
  text
    .replace(/&#8204;|&zwnj;/g, '')
    .replace(/&#(\d+);/g, (_match, code: string) => String.fromCharCode(Number(code)))
    .replace(/&([a-z]+);/gi, (match, name: string) => ENTITIES[name.toLowerCase()] ?? match);

// Text that is put back into the HTML: its signs become entities again, so that no later step takes them for markup.
const encode = (text: string): string => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// The words of a piece of HTML, as a person reads them.
const squash = (text: string): string =>
  decode(text.replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();

// Wraps one line at the width. A list item keeps a hanging indent. A word longer than the width stays whole.
function wrapLine(line: string): string[] {
  if (line.length <= WIDTH) {
    return [line];
  }
  const marker = /^(\s*)(\d+\.\s+|-\s+)/.exec(line);
  const indent = marker ? ' '.repeat(marker[0].length) : '';
  const out: string[] = [];
  let current = '';
  for (const word of line.trim().split(' ')) {
    const candidate = current ? `${current} ${word}` : word;
    if (current && candidate.length > WIDTH) {
      out.push(current);
      current = indent + word;
    } else {
      current = candidate;
    }
  }
  return current ? [...out, current] : out;
}

// Ordered lists, then unordered list items.
function lists(html: string): string {
  const ordered = html.replace(/<ol[^>]*>([\s\S]*?)<\/ol>/gi, (_match, inner: string) => {
    let n = 0;
    return `\n${inner.replace(/<li[^>]*>/gi, () => `\n${++n}. `)}\n\n`;
  });
  return ordered.replace(/<li[^>]*>/gi, '\n- ').replace(/<\/ul>/gi, '\n\n');
}

// A button link becomes its label, a colon, and the URL on the next line.
const links = (html: string): string =>
  html.replace(/<a\s([^>]*?)href="([^"]*)"([^>]*)>([\s\S]*?)<\/a>/gi, (_match, before: string, href: string, after: string, inner: string) => {
    const text = squash(inner);
    const url = decode(href).replace(/^mailto:/i, '');
    if (/data-button/.test(before + after)) {
      return encode(`\n${text}:\n${url}\n\n`);
    }
    return encode(!text || text === url ? url : `${text} (${url})`);
  });

// Headings are underlined with hyphens of the same length as the longest line.
const headings = (html: string): string =>
  html.replace(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi, (_match, _level: string, inner: string) => {
    const lines = wrapLine(squash(inner));
    return `\n\n${encode(lines.join('\n'))}\n${'-'.repeat(Math.max(...lines.map((line) => line.length)))}\n\n`;
  });

// Removes every match of `pattern` until none is left, so a comment or a tag that removing another one puts together goes too.
const removeAll = (text: string, pattern: RegExp): string => {
  let before: string;
  let after = text;
  do {
    before = after;
    after = before.replace(pattern, '');
  } while (after !== before);
  return after;
};

// A table row with a row header and one value becomes "Label: value". Then the blocks become line breaks, and the tags go.
const blocks = (html: string): string =>
  removeAll(
    html
      .replace(/<tr[^>]*>\s*<th[^>]*>([\s\S]*?)<\/th>\s*<td[^>]*>([\s\S]*?)<\/td>\s*<\/tr>/gi, (_match, label: string, value: string) =>
        encode(`\n${squash(label)}: ${squash(value)}`),
      )
      .replace(/<p[^>]*data-tight[^>]*>([\s\S]*?)<\/p>/gi, '\n$1\n')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/p>/gi, '\n\n')
      .replace(/<\/table>/gi, '\n\n')
      .replace(/<\/(div|tr|td|th)>/gi, '\n'),
    /<[^>]+>/g,
  );

const withoutHidden = (html: string): string =>
  removeAll(removeAll(removeAll(html, /<!--[\s\S]*?-->/g), /<head[\s\S]*?<\/head>/gi), /<(style|script)[\s\S]*?<\/\1>/gi).replace(/\s+/g, ' ');

/** The text/plain version of the email `html`, wrapped at 72 characters. */
export function toPlainText(html: string): string {
  // Text that only the plain-text version has. It is set aside so that its line breaks survive.
  const only: string[] = [];
  const marked = html.replace(/<!--text:skip-->[\s\S]*?<!--\/text:skip-->/g, '').replace(/<!--text:only([\s\S]*?)-->/g, (_match, body: string) => {
    only.push(decode(body.replace(/^\n|\n$/g, '')));
    return `${only.length - 1}`;
  });
  const text = decode(blocks(headings(links(lists(withoutHidden(marked)))))).replace(
    /(\d+)/g,
    (_match, i: string) => `\n${only[Number(i)] ?? ''}\n`,
  );
  const wrapped = text.split('\n').flatMap((raw) => wrapLine(raw.replace(/[ \t]+/g, ' ').trim()));
  return `${wrapped
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/^\n+/, '')
    .replace(/\s+$/, '')}\n`;
}
