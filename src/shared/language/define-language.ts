// How an application adds a language, adds texts to one, or changes texts of one.
//
// The texts are checked here by hand, not with zod as the builder checks its input: zod would add about 5 KB, compressed, to the library that every
// page downloads (measured), and the shape of a text is small.
import { addTexts } from './language';
import { standardCode } from './reader';
import type { Text, Texts } from './language';

const FORMS: ReadonlySet<string> = new Set(['zero', 'one', 'two', 'few', 'many', 'other']);

// Words, or words for each plural rule with "other" among them, and no other key.
const isText = (text: Text): boolean => {
  if (typeof text === 'string') {
    return true;
  }
  if (typeof text !== 'object' || text === null || Array.isArray(text)) {
    return false;
  }
  const entries = Object.entries(text);
  return entries.some(([form]) => form === 'other') && entries.every(([form, words]) => FORMS.has(form) && typeof words === 'string');
};

/**
 * Adds a language, or adds texts to one, or changes texts of one. A text that is given replaces the one of the same key; every other stays.
 * Each component on the page is drawn again in the new texts.
 */
export function defineLanguage(code: string, texts: Texts): void {
  const tag = standardCode(code);
  if (tag === null) {
    throw new TypeError(`"${code}" is not a language code`);
  }
  for (const [key, text] of Object.entries(texts)) {
    if (!isText(text)) {
      throw new TypeError(`The text "${key}" of the language ${tag} is neither words nor words for each plural rule with "other"`);
    }
  }
  addTexts(tag, texts);
}
