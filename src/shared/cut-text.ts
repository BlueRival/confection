// Cuts the text in a box to a length, and keeps the cursor where it is.

/** The text up to this length. A character that takes two places, such as an emoji, is never cut in half. */
export const shortened = (text: string, most: number): string => {
  const end = /[\uD800-\uDBFF]/.test(text.charAt(most - 1)) && /[\uDC00-\uDFFF]/.test(text.charAt(most)) ? most - 1 : most;
  return text.slice(0, end);
};

/** A box with text. One for an email address or a number has no cursor that a script can read. */
interface TextBox {
  value: string;
  readonly selectionStart?: number | null;
  setSelectionRange?(start: number, end: number): void;
}

/** Cuts what is over the length off the end of the text in a box, and says how many characters that was. */
export function cutTo(box: TextBox, most: number): number {
  const text = box.value;
  if (text.length <= most) {
    return 0;
  }
  const kept = shortened(text, most);
  const cursor = box.selectionStart ?? null;
  box.value = kept;
  if (cursor !== null) {
    const place = Math.min(cursor, kept.length);
    box.setSelectionRange?.(place, place);
  }
  return text.length - kept.length;
}
