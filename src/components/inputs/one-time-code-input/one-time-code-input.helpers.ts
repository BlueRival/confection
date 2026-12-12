// The text of a one-time code: what the field keeps of what a person types or pastes.
export type CodeCharacters = 'digits' | 'letters-and-digits';

const NOT_A_DIGIT = /\D/g;
const NOT_A_LETTER_OR_DIGIT = /[^a-z0-9]/gi;

/** The characters of the text that a code can have, without spaces, hyphens, and other characters, up to the length. */
export const codeIn = (text: string, characters: CodeCharacters, length: number): string =>
  text.replace(characters === 'letters-and-digits' ? NOT_A_LETTER_OR_DIGIT : NOT_A_DIGIT, '').slice(0, length);

const USUAL_LENGTH = 6;
/** The number of characters a code has: the length that was asked for, or 6 when that is no whole number above zero. */
export const codeLength = (length: number): number => (Number.isInteger(length) && length > 0 ? length : USUAL_LENGTH);
