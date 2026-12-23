// The email layouts of the design system. An email is made where it is sent, so this module needs no browser: it fills the
// template of a layout with the data of one message and gives back the HTML part and the text part.
import { EMAIL_TEMPLATES } from '../generated/email-templates';
import type { EmailLayout } from '../generated/email-templates';
import { light } from '../generated/tokens.mjs';
import { toPlainText } from './plain-text';
import { renderTemplate } from './template';
import type { EmailValue } from './template';
import { findUnresolved, resolveTokens, tokenMap } from './token-values';

export type { EmailLayout, EmailValue };

/** The most bytes of HTML that one email may have. Gmail cuts a longer message off. */
export const MAX_HTML_BYTES = 102 * 1024;

/** The names of the email layouts. */
export const EMAIL_LAYOUTS: readonly EmailLayout[] = Object.keys(EMAIL_TEMPLATES).filter((name): name is EmailLayout => name in EMAIL_TEMPLATES);

export interface RenderedEmail {
  /** The HTML part, with every token as a value. */
  readonly html: string;
  /** The text part. */
  readonly text: string;
  /** What is wrong with the HTML part for email clients: its size, or a character that is not ASCII. */
  readonly problems: readonly string[];
}

const TOKENS = tokenMap(light);

function problemsOf(html: string): string[] {
  const bytes = new TextEncoder().encode(html).length;
  return [
    ...(bytes > MAX_HTML_BYTES ? [`${bytes} bytes of HTML is over the ${MAX_HTML_BYTES / 1024} KB limit`] : []),
    ...(/[\u0080-\uFFFF]/.test(html) ? ['the HTML has a non-ASCII character'] : []),
  ];
}

/**
 * The email of the layout `layout` for one message. `data` holds what the template of the layout names.
 * It throws when the data lacks a value that the template needs, or names a token that does not exist.
 */
export function renderEmail(layout: EmailLayout, data: Readonly<Record<string, EmailValue>>): RenderedEmail {
  const html = resolveTokens(renderTemplate(EMAIL_TEMPLATES[layout], data), TOKENS);
  const left = findUnresolved(html);
  if (left.length > 0) {
    throw new Error(`${layout}: ${left.length} var( reference(s) remain, first: ${left[0] ?? ''}`);
  }
  return { html, text: toPlainText(html), problems: problemsOf(html) };
}
