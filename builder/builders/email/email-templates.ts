// What is decided about the email layouts without a file: the band part, which files are layouts and which are shared parts, and the module
// that holds each layout with its shared parts put in. The edge that reads the files is read-email-templates.ts.
import { z } from 'zod';

/** The files of the email templates by name without `.html`. */
export const templateFilesSchema = z.record(z.string(), z.string()).readonly();
export type TemplateFiles = z.infer<typeof templateFilesSchema>;

const LAYOUT = /-email$/;
const PARTIAL = /\{\{>\s*([a-z0-9-]+)\s*\}\}/gi;
// A shared part may hold another. More rounds than this means two parts hold each other.
const MOST_ROUNDS = 8;

const bandCell = (percent: string, number: number): string =>
  `<td width="${percent}%" height="4" bgcolor="var(--cf-color-signature-band-${number})" style="width:${percent}%;height:4px;font-size:0;line-height:0;background-color:var(--cf-color-signature-band-${number});">&nbsp;</td>`;

/** The shared part that draws the signature band: one cell for each of its `count` colors. A system without a band has an empty part. */
export function bandPartial(count: number): string {
  if (count === 0) {
    return '<!--text:skip--><!--/text:skip-->\n';
  }
  const percent = String(Math.floor((100 / count) * 100) / 100);
  const cells = Array.from({ length: count }, (_item, index) => bandCell(percent, index + 1));
  return [
    '<!--text:skip--><tr><td style="font-size:0;line-height:0;">',
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>',
    ...cells,
    '</tr></table>',
    '</td></tr><!--/text:skip-->',
    '',
  ].join('\n');
}

function withPartials(id: string, source: string, partials: TemplateFiles): string {
  let text = source;
  for (let round = 0; round <= MOST_ROUNDS; round++) {
    if (!PARTIAL.test(text)) {
      return text;
    }
    text = text.replace(PARTIAL, (_match, name: string) => {
      const partial = partials[name];
      if (partial === undefined) {
        throw new Error(`${id}: unknown partial ${name}`);
      }
      return partial;
    });
  }
  throw new Error(`${id}: the partials nest too deep`);
}

/** Each layout of `files` with its shared parts put in, by the name of the layout. `count` is the number of colors of the signature band. */
export function layoutTemplates(files: TemplateFiles, count: number): TemplateFiles {
  const partials = { ...files, 'brand-band': bandPartial(count) };
  const ids = Object.keys(files)
    .filter((name) => LAYOUT.test(name))
    .toSorted();
  if (ids.length === 0) {
    throw new Error('there is no email layout');
  }
  return Object.fromEntries(ids.map((id) => [id, withPartials(id, files[id] ?? '', partials)]));
}

/** The text of src/generated/email-templates.ts. */
export const emailTemplatesModule = (templates: TemplateFiles): string =>
  [
    '// The templates of the email layouts, each with its shared parts put in. Written by the builder; do not edit.',
    `export type EmailLayout = ${Object.keys(templates)
      .map((id) => JSON.stringify(id))
      .join(' | ')};`,
    `export const EMAIL_TEMPLATES: Readonly<Record<EmailLayout, string>> = ${JSON.stringify(templates, null, 2)};`,
    '',
  ].join('\n');

/** The text of the type declarations of the email module of the package. */
export const emailModuleTypes = (templates: TemplateFiles): string =>
  [
    '/** The name of an email layout. */',
    `export type EmailLayout = ${Object.keys(templates)
      .map((id) => JSON.stringify(id))
      .join(' | ')};`,
    '/** The most bytes of HTML that one email may have. */',
    'export declare const MAX_HTML_BYTES: number;',
    '/** The names of the email layouts. */',
    'export declare const EMAIL_LAYOUTS: readonly EmailLayout[];',
    '/** A value that an email template writes or reads: a text, a number, true or false, nothing, or a list or an object of such values. */',
    'export type EmailValue = string | number | boolean | null | undefined | readonly EmailValue[] | { readonly [name: string]: EmailValue };',
    'export interface RenderedEmail {',
    '  /** The HTML part, with every token as a value. */',
    '  readonly html: string;',
    '  /** The text part. */',
    '  readonly text: string;',
    '  /** What is wrong with the HTML part for email clients: its size, or a character that is not ASCII. */',
    '  readonly problems: readonly string[];',
    '}',
    '/** The email of the layout for one message. `data` holds what the template of the layout names. It throws when the data lacks a value that the template needs. */',
    'export declare function renderEmail(layout: EmailLayout, data: Readonly<Record<string, EmailValue>>): RenderedEmail;',
    '',
  ].join('\n');
