// Writes src/examples/email.example.ts from the email templates of the library, so the example is what `renderEmail` gives. Run it with
// `npm run emails:write` after a change of a template or of the messages; a test compares the file.
import fs from 'node:fs';
import path from 'node:path';
import { format } from 'prettier';
import { layoutTemplates } from '../builder/builders/email/email-templates.ts';
import { readEmailTemplates } from '../builder/builders/email/read-email-templates.ts';
import { removeAll } from '../src/email/remove-all.ts';
import { renderTemplate } from '../src/email/template.ts';
import { EXAMPLE_EMAILS } from './email-messages.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
// The stripe at the top has the colors of one brand, so the example, which is the same for every brand, has none.
const TEMPLATES = layoutTemplates(readEmailTemplates(path.join(ROOT, 'src', 'email', 'templates')), 0);
export const EMAIL_EXAMPLE = path.join(ROOT, 'src', 'examples', 'email.example.ts');

const DESCRIPTION =
  'Whole emails as plain HTML, each made from one message by `renderEmail(layout, message)` of `confection/email`. Mail programs run no scripts and know no custom properties, so an email holds no components: `renderEmail` writes the colors and sizes of your brand as values, adds the line that an inbox shows beside the subject, and gives a text part too. The layouts are `alert-email`, `announcement-email`, `digest-email` and `single-column-email`.';

// The line for the inbox, with the characters after it that keep the rest of the text out of the inbox.
const HIDDEN_LINE = /<div style="display:none;.*?<\/div>/s;

// What a page can show of an email: its content, without the head, the hidden line, the notes for one mail program, the classes that only the head reads,
// and the colors in the old attribute, which holds no custom property.
function contentOf(html: string): string {
  const content = html.slice(html.indexOf('<div role="article"'), html.lastIndexOf('</body>'));
  return removeAll(content.replace(HIDDEN_LINE, ''), /<!--.*?-->/gs)
    .replace(/ class="[^"]*"/g, '')
    .replace(/ bgcolor="[^"]*"/g, '')
    .trim();
}

/** The text of the file with the example. */
export async function emailExample(): Promise<string> {
  const samples = await Promise.all(
    EXAMPLE_EMAILS.map(async ({ name, layout, message }) => {
      const html = await format(contentOf(renderTemplate(TEMPLATES[layout] ?? '', message)), { parser: 'html', printWidth: 120 });
      return { name, html: html.trim() };
    }),
  );
  const list = samples.map(({ name, html }) => `{ name: ${JSON.stringify(name)}, html: \`${html}\` }`).join(',\n');
  const text = `// Written by \`npm run emails:write\` from src/email/templates and spec-support/email-messages.ts; do not edit.
import type { Example } from '../../spec-support/sample.ts';

export const example: Example = { title: 'Emails', group: 'Emails', description: ${JSON.stringify(DESCRIPTION)}, samples: [${list}] };
`;
  const options = { ...JSON.parse(fs.readFileSync(path.join(ROOT, '.prettierrc.json'), 'utf8')), parser: 'typescript' };
  return format(text, options);
}

if (process.argv[1] === import.meta.filename) {
  fs.writeFileSync(EMAIL_EXAMPLE, await emailExample());
}
